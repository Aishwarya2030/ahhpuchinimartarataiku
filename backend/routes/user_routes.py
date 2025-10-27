"""User Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models.user import User
from models.user_badge import UserBadge
from models.badge import Badge

user_bp = Blueprint('users', __name__)

@user_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    """Get user profile"""
    try:
        user_id = get_jwt_identity()
        user = db.session.get(User, user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        return jsonify(user.to_dict()), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@user_bp.route('/badges', methods=['GET'])
@jwt_required()
def get_user_badges():
    """Get user's badges"""
    try:
        user_id = get_jwt_identity()
        badges = UserBadge.query.filter_by(user_id=user_id).all()
        
        return jsonify([b.to_dict() for b in badges]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

