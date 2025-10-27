"""Carbon Tracking Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models.carbon_activity import CarbonActivity
from models.eco_point import EcoPoint
from models.user import User
from sqlalchemy import func
from datetime import datetime, timedelta

carbon_bp = Blueprint('carbon', __name__)

@carbon_bp.route('/test-auth', methods=['GET'])
@jwt_required()
def test_auth():
    """Test endpoint to debug auth issues"""
    try:
        user_id = get_jwt_identity()
        return jsonify({
            'message': 'Auth working',
            'user_id': user_id,
            'authorization_header': str(request.headers.get('Authorization', 'None'))
        }), 200
    except Exception as e:
        import traceback
        return jsonify({
            'error': str(e),
            'traceback': traceback.format_exc(),
            'auth_header': str(request.headers.get('Authorization', 'None'))
        }), 500

@carbon_bp.route('/activities', methods=['GET'])
@jwt_required()
def get_activities():
    """Get user's carbon activities"""
    try:
        user_id = get_jwt_identity()
        activities = CarbonActivity.query.filter_by(user_id=user_id).order_by(CarbonActivity.created_at.desc()).all()
        
        return jsonify([activity.to_dict() for activity in activities]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@carbon_bp.route('/activities', methods=['POST'])
@jwt_required()
def log_activity():
    """Log a new carbon activity"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        # Handle string carbon_emission_kg if it comes from frontend
        carbon_emission = data.get('carbon_emission_kg', 0)
        if isinstance(carbon_emission, str):
            carbon_emission = float(carbon_emission)
        
        activity = CarbonActivity(
            user_id=user_id,
            activity_type=data.get('activity_type', 'transport'),
            activity_name=data.get('activity_name'),
            description=data.get('description'),
            carbon_emission_kg=carbon_emission,
            distance=data.get('distance'),
            fuel_type=data.get('fuel_type'),
            quantity=data.get('quantity')
        )
        
        db.session.add(activity)
        
        # Award ecopoints for logging activity - at least 10 points per activity
        carbon_kg = float(carbon_emission) if carbon_emission else 0
        # Award more points for lower emissions, minimum 10 points
        points_earned = max(10, abs(int(carbon_kg * -1))) if carbon_kg > 0 else 10
        if carbon_kg == 0 or carbon_kg <= 0.5:
            points_earned = 20  # Bonus for very low/no emissions
        
        eco_point = EcoPoint(
            user_id=user_id,
            points=points_earned,
            reason=f"Logged {data.get('activity_name', 'activity')}",
            source='activity'
        )
        
        # Update user's total ecopoints
        user = db.session.get(User, user_id)
        user.total_ecopoints += points_earned
        
        # Check level up
        new_level = user.total_ecopoints // 1000 + 1
        if new_level > user.level:
            user.level = new_level
        
        db.session.add(eco_point)
        db.session.commit()
        
        return jsonify({
            'message': 'Activity logged successfully',
            'activity': activity.to_dict(),
            'points_earned': points_earned
        }), 201
    
    except Exception as e:
        import traceback
        print(f"Error in log_activity: {traceback.format_exc()}")
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@carbon_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_carbon_stats():
    """Get user's carbon statistics"""
    try:
        user_id = get_jwt_identity()
        
        # Total emissions
        total_emissions = db.session.query(func.sum(CarbonActivity.carbon_emission_kg)).filter_by(user_id=user_id).scalar() or 0
        
        # Weekly emissions
        week_ago = datetime.utcnow() - timedelta(days=7)
        weekly_emissions = db.session.query(func.sum(CarbonActivity.carbon_emission_kg)).filter(
            CarbonActivity.user_id == user_id,
            CarbonActivity.created_at >= week_ago
        ).scalar() or 0
        
        # Total activities
        total_activities = CarbonActivity.query.filter_by(user_id=user_id).count()
        
        return jsonify({
            'total_emissions_kg': round(total_emissions, 2),
            'weekly_emissions_kg': round(weekly_emissions, 2),
            'total_activities': total_activities
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

