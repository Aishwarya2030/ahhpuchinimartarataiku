"""EcoPoints Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models.eco_point import EcoPoint
from models.user import User

points_bp = Blueprint('points', __name__)

@points_bp.route('/history', methods=['GET'])
@jwt_required()
def get_points_history():
    """Get user's ecopoints history"""
    try:
        user_id = get_jwt_identity()
        points = EcoPoint.query.filter_by(user_id=user_id).order_by(EcoPoint.created_at.desc()).limit(50).all()
        
        return jsonify([p.to_dict() for p in points]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@points_bp.route('/leaderboard', methods=['GET'])
@jwt_required()
def get_leaderboard():
    """Get ecopoints leaderboard"""
    try:
        # Get top 100 users by total_ecopoints
        users = db.session.query(User).order_by(User.total_ecopoints.desc()).limit(100).all()
        
        return jsonify([user.to_dict() for user in users]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

