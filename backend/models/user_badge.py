"""User Badge Model"""
from sqlalchemy import Column, Integer, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from database import db

class UserBadge(db.Model):
    """Association table for users and badges"""
    __tablename__ = 'user_badges'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    badge_id = Column(Integer, ForeignKey('badges.id'), nullable=False)
    earned_at = Column(DateTime, default=datetime.utcnow)
    is_featured = Column(Boolean, default=False)  # Show on profile
    
    # Relationships
    user = relationship('User', back_populates='badges')
    badge = relationship('Badge', back_populates='user_badges')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'badge_id': self.badge_id,
            'earned_at': self.earned_at.isoformat() if self.earned_at else None,
            'is_featured': self.is_featured,
            'badge': self.badge.to_dict() if self.badge else None
        }

