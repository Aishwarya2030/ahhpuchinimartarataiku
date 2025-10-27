"""Carbon Activity Model"""
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Enum
from sqlalchemy.orm import relationship
from datetime import datetime
from database import db
import enum

class ActivityType(enum.Enum):
    TRANSPORT = "transport"
    FOOD = "food"
    ENERGY = "energy"
    LIFESTYLE = "lifestyle"

class CarbonActivity(db.Model):
    """Carbon emission tracking activities"""
    __tablename__ = 'carbon_activities'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    activity_type = Column(String(50), nullable=False)
    activity_name = Column(String(200), nullable=False)
    description = Column(String(500))
    carbon_emission_kg = Column(Float, nullable=False)
    distance = Column(Float)  # For transport activities
    fuel_type = Column(String(50))  # For transport
    quantity = Column(Float)  # For food/lifestyle items
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    user = relationship('User', back_populates='activities')
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'activity_type': self.activity_type,
            'activity_name': self.activity_name,
            'description': self.description,
            'carbon_emission_kg': self.carbon_emission_kg,
            'distance': self.distance,
            'fuel_type': self.fuel_type,
            'quantity': self.quantity,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

