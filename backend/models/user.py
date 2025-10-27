"""User Model"""
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from database import db

class User(db.Model):
    """User model for authentication and profile"""
    __tablename__ = 'users'
    
    id = Column(Integer, primary_key=True)
    username = Column(String(80), unique=True, nullable=False)
    email = Column(String(120), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(100))
    avatar_url = Column(String(255))
    is_active = Column(Boolean, default=True)
    total_ecopoints = Column(Integer, default=0)
    level = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    activities = relationship('CarbonActivity', back_populates='user')
    points = relationship('EcoPoint', back_populates='user')
    badges = relationship('UserBadge', back_populates='user')
    donations = relationship('Donation', back_populates='user')
    challenges = relationship('Challenge', back_populates='user')
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'full_name': self.full_name,
            'avatar_url': self.avatar_url,
            'total_ecopoints': self.total_ecopoints,
            'level': self.level,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

