"""
EcoQuest Backend - Main Flask Application
"""
from flask import Flask, jsonify
from flask_migrate import Migrate
from flask_jwt_extended import JWTManager
from flask_cors import CORS
from datetime import timedelta
import os
from dotenv import load_dotenv
from database import db

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# Configuration
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
# Use SQLite for easier development setup (switch to PostgreSQL in production)
base_dir = os.path.abspath(os.path.dirname(__file__))
instance_dir = os.path.join(base_dir, 'instance')
os.makedirs(instance_dir, exist_ok=True)
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', f'sqlite:///{os.path.join(instance_dir, "ecoquest.db")}')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.getenv('SECRET_KEY', 'jwt-secret-key')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=7)
app.config['JWT_HEADER_NAME'] = 'Authorization'
app.config['JWT_HEADER_TYPE'] = 'Bearer'

# Initialize extensions
db.init_app(app)
migrate = Migrate(app, db)
jwt = JWTManager(app)

# Configure JWT error handlers
@jwt.expired_token_loader
def expired_token_callback(jwt_header, jwt_payload):
    return jsonify({'error': 'Token has expired'}), 401

@jwt.invalid_token_loader
def invalid_token_callback(error):
    return jsonify({'error': f'Invalid token: {str(error)}'}), 422

CORS(app, origins=["http://localhost:3000"])

# Import models (must be done after db initialization)
from models.user import User
from models.carbon_activity import CarbonActivity
from models.eco_point import EcoPoint
from models.badge import Badge
from models.user_badge import UserBadge
from models.donation import Donation
from models.challenge import Challenge

# Import routes
from routes.auth_routes import auth_bp
from routes.carbon_routes import carbon_bp
from routes.points_routes import points_bp
from routes.donation_routes import donation_bp
from routes.challenge_routes import challenge_bp
from routes.user_routes import user_bp

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(carbon_bp, url_prefix='/api/carbon')
app.register_blueprint(points_bp, url_prefix='/api/points')
app.register_blueprint(donation_bp, url_prefix='/api/donations')
app.register_blueprint(challenge_bp, url_prefix='/api/challenges')
app.register_blueprint(user_bp, url_prefix='/api/users')

@app.route('/api/health')
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "EcoQuest API is running"}), 200

@app.route('/')
def index():
    return jsonify({"message": "EcoQuest API", "version": "1.0.0"}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)

