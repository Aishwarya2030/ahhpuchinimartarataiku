"""Donation Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models.donation import Donation
from models.user import User

donation_bp = Blueprint('donations', __name__)

@donation_bp.route('/projects', methods=['GET'])
def get_donation_projects():
    """Get available donation projects"""
    projects = [
        {
            'id': 1,
            'type': 'tree_planting',
            'name': 'Reforest Amazon',
            'description': 'Plant a tree in the Amazon rainforest',
            'ecopoints_required': 100,
            'carbon_offset_kg': 20.0
        },
        {
            'id': 2,
            'type': 'renewable_energy',
            'name': 'Solar Panel Installation',
            'description': 'Support clean energy in developing countries',
            'ecopoints_required': 500,
            'carbon_offset_kg': 100.0
        },
        {
            'id': 3,
            'type': 'clean_water',
            'name': 'Clean Water Initiative',
            'description': 'Provide access to clean water in Africa',
            'ecopoints_required': 250,
            'carbon_offset_kg': 50.0
        }
    ]
    return jsonify(projects), 200

@donation_bp.route('/donate', methods=['POST'])
@jwt_required()
def make_donation():
    """Make an impact donation"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        project_name = data.get('project_name')
        donation_type = data.get('donation_type')
        ecopoints_spent = data.get('ecopoints_spent')
        carbon_offset_kg = data.get('carbon_offset_kg', 0)
        
        # Get user
        user = db.session.get(User, user_id)
        
        if user.total_ecopoints < ecopoints_spent:
            return jsonify({'error': 'Insufficient ecopoints'}), 400
        
        # Create donation
        donation = Donation(
            user_id=user_id,
            donation_type=donation_type,
            project_name=project_name,
            ecopoints_spent=ecopoints_spent,
            carbon_offset_kg=carbon_offset_kg,
            impact_description=data.get('impact_description', '')
        )
        
        # Deduct ecopoints from user
        user.total_ecopoints -= ecopoints_spent
        
        db.session.add(donation)
        db.session.commit()
        
        return jsonify({
            'message': 'Donation successful',
            'donation': donation.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@donation_bp.route('/history', methods=['GET'])
@jwt_required()
def get_donation_history():
    """Get user's donation history"""
    try:
        user_id = get_jwt_identity()
        donations = Donation.query.filter_by(user_id=user_id).order_by(Donation.created_at.desc()).all()
        
        return jsonify([d.to_dict() for d in donations]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

