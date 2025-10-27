"""Challenge Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import db
from models.challenge import Challenge
from datetime import datetime, timedelta

challenge_bp = Blueprint('challenges', __name__)

@challenge_bp.route('/available', methods=['GET'])
def get_available_challenges():
    """Get available challenges"""
    challenges = [
        {
            'id': 1,
            'title': 'Walk to Work Week',
            'description': 'Walk or bike to work for 5 days',
            'target_value': 5,
            'reward_ecopoints': 200,
            'timeframe_days': 7
        },
        {
            'id': 2,
            'title': 'Meatless Monday',
            'description': 'Eat vegetarian 3 times this week',
            'target_value': 3,
            'reward_ecopoints': 150,
            'timeframe_days': 7
        },
        {
            'id': 3,
            'title': 'Energy Saver',
            'description': 'Reduce energy usage by 20% this week',
            'target_value': 20,
            'reward_ecopoints': 300,
            'timeframe_days': 7
        }
    ]
    return jsonify(challenges), 200

@challenge_bp.route('/join', methods=['POST'])
@jwt_required()
def join_challenge():
    """Join a challenge"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        challenge_data = {
            'user_id': user_id,
            'title': data.get('title'),
            'description': data.get('description'),
            'target_value': data.get('target_value'),
            'reward_ecopoints': data.get('reward_ecopoints'),
            'end_date': datetime.utcnow() + timedelta(days=data.get('timeframe_days', 7))
        }
        
        challenge = Challenge(**challenge_data)
        db.session.add(challenge)
        db.session.commit()
        
        return jsonify({
            'message': 'Challenge joined successfully',
            'challenge': challenge.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@challenge_bp.route('/active', methods=['GET'])
@jwt_required()
def get_active_challenges():
    """Get user's active challenges"""
    try:
        user_id = get_jwt_identity()
        challenges = Challenge.query.filter_by(user_id=user_id, is_completed=False).all()
        
        return jsonify([c.to_dict() for c in challenges]), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

