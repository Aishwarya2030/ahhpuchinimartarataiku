"""EcoPoint Model"""
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import db

class EcoPoint(db.Model):
    """Gamification points earned by users"""
    __tablename__ = 'ecopoints'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    points = Column(Integer, nullable=False)
    reason = Column(String(200))  # Why points were awarded
    source = Column(String(100))  # e.g., 'activity', 'challenge', 'daily_bonus'
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship('User', back_populates='points')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'points': self.points,
            'reason': self.reason,
            'source': self.source,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

