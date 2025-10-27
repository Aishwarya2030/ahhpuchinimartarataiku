"""Badge Model"""
from sqlalchemy import Column, Integer, String, Integer as SqlInteger
from sqlalchemy.orm import relationship
from database import db

class Badge(db.Model):
    """Achievement badges users can unlock"""
    __tablename__ = 'badges'
    
    id = Column(Integer, primary_key=True)
    name = Column(String(100), unique=True, nullable=False)
    description = Column(String(500))
    icon_url = Column(String(255))
    rarity = Column(String(50))  # 'common', 'rare', 'epic', 'legendary'
    required_ecopoints = Column(SqlInteger, default=0)
    requirement_type = Column(String(100))  # 'points', 'activities', 'challenges'
    requirement_value = Column(Integer, default=0)
    
    # Relationships
    user_badges = relationship('UserBadge', back_populates='badge')
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'icon_url': self.icon_url,
            'rarity': self.rarity,
            'required_ecopoints': self.required_ecopoints,
            'requirement_type': self.requirement_type,
            'requirement_value': self.requirement_value
        }

