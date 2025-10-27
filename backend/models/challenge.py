"""Challenge Model"""
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from database import db

class Challenge(db.Model):
    """Community challenges for users"""
    __tablename__ = 'challenges'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(String(500))
    target_value = Column(Integer, nullable=False)  # e.g., 10 activities in a week
    current_progress = Column(Integer, default=0)
    reward_ecopoints = Column(Integer, nullable=False)
    is_completed = Column(Boolean, default=False)
    start_date = Column(DateTime, default=datetime.utcnow)
    end_date = Column(DateTime)
    
    # Relationships
    user = relationship('User', back_populates='challenges')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'description': self.description,
            'target_value': self.target_value,
            'current_progress': self.current_progress,
            'reward_ecopoints': self.reward_ecopoints,
            'is_completed': self.is_completed,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'end_date': self.end_date.isoformat() if self.end_date else None
        }

