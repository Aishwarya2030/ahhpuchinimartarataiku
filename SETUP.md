# EcoQuest Setup Guide

This guide will help you set up and run the EcoQuest application locally.

## Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL 12+

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python -m venv venv
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file in the backend directory:
```
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/ecoquest_db
SECRET_KEY=your-secret-key-here
FLASK_ENV=development
FLASK_DEBUG=True
```

5. Create PostgreSQL database:
```bash
psql -U postgres
CREATE DATABASE ecoquest_db;
```

6. Initialize database and run migrations:
```bash
flask db init
flask db migrate -m "Initial migration"
flask db upgrade
```

7. Start the backend server:
```bash
python -m backend.app
```

The backend will run on http://localhost:5000

## Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on http://localhost:3000

## Usage

1. Open your browser and navigate to http://localhost:3000
2. Register a new account
3. Start tracking your carbon footprint!
4. Complete challenges to earn EcoPoints
5. Redeem points to support environmental projects

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Carbon Tracking
- `GET /api/carbon/activities` - Get user activities
- `POST /api/carbon/activities` - Log new activity
- `GET /api/carbon/stats` - Get carbon statistics

### Points & Challenges
- `GET /api/points/history` - Get points history
- `GET /api/points/leaderboard` - Get leaderboard
- `GET /api/challenges/available` - Get available challenges
- `POST /api/challenges/join` - Join a challenge

### Donations
- `GET /api/donations/projects` - Get donation projects
- `POST /api/donations/donate` - Make a donation
- `GET /api/donations/history` - Get donation history

## Troubleshooting

### Database Connection Issues
- Make sure PostgreSQL is running
- Verify database credentials in `.env`
- Check that the database exists

### Module Import Errors
- Ensure virtual environment is activated
- Try `pip install -r requirements.txt` again

### Frontend Not Loading
- Check that the backend is running on port 5000
- Clear browser cache
- Check browser console for errors

## Next Steps

- Customize the brand colors in `tailwind.config.js`
- Add more carbon calculation algorithms
- Integrate real carbon footprint APIs
- Add email notifications
- Implement social sharing features

