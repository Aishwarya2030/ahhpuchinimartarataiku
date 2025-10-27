"""Donation Model"""
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
from database import db
import enum

class DonationType(enum.Enum):
    TREE_PLANTING = "tree_planting"
    RENEWABLE_ENERGY = "renewable_energy"
    CLEAN_WATER = "clean_water"
    CONSERVATION = "conservation"

class Donation(db.Model):
    """Impact donations made by users"""
    __tablename__ = 'donations'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    donation_type = Column(String(50), nullable=False)
    project_name = Column(String(200), nullable=False)
    ecopoints_spent = Column(Integer, nullable=False)
    carbon_offset_kg = Column(Float, nullable=False)  # Estimated offset
    impact_description = Column(String(500))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship('User', back_populates='donations')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'donation_type': self.donation_type,
            'project_name': self.project_name,
            'ecopoints_spent': self.ecopoints_spent,
            'carbon_offset_kg': self.carbon_offset_kg,
            'impact_description': self.impact_description,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

