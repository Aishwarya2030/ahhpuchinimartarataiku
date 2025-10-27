# 🌍 EcoQuest: Gamified Carbon Tracker & Impact Platform

EcoQuest is a **gamified carbon tracking platform** that helps users monitor, reduce, and offset their carbon emissions — while making it **fun, social, and impactful**.  
Track your daily activities, complete eco-challenges, earn points, compete with friends, and fund real-world sustainability projects.

---

## ✨ Features

- 📊 **AI-Powered Carbon Tracker** — Track emissions from travel, food, and lifestyle choices.  
- 🎮 **Gamification System** — Earn EcoPoints, level up, and unlock badges.  
- 🌱 **Impact Giving** — Redeem points to plant trees or support verified green projects.  
- 👥 **Community Challenges** — Compete with friends, schools, or companies.  
- 💚 **Weekly Insights** — Personalized AI tips to reduce your footprint.  

---

## ⚙️ Tech Stack

- **Frontend:** React + TailwindCSS  
- **Backend:** Flask (Python) or Node.js  
- **Database:** PostgreSQL  
- **Authentication:** JWT / Firebase Auth  
- **APIs:** Carbon Footprint API, Impact API (for donations), optional AI Coach integration  

---

## 🚀 Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/ecoquest.git
cd ecoquest
```

### 2. Create Virtual Environment (Backend)
```bash
python -m venv venv
venv\Scripts\activate      # For Windows
source venv/bin/activate     # For Mac/Linux
```

### 3. Install Backend Dependencies
```bash
pip install -r requirements.txt
```

### 4. Setup Frontend (React)
```bash
cd client
npm install
```

### 5. Setup PostgreSQL Database
Download PostgreSQL → https://www.postgresql.org/download/

Check installation:
```bash
psql --version
```

Create Database:
```bash
psql -U postgres
CREATE DATABASE ecoquest_db;
```

Create `.env` file:
```
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/ecoquest_db
SECRET_KEY=your_secret_key
```

### 6. Run Migrations (Flask)
```bash
flask db init
flask db migrate -m "Initial migration"
flask db upgrade
```

### 7. Start Backend
```bash
flask run
```

### 8. Start Frontend
```bash
cd client
npm start
```

---

## 🧠 Core Modules

| Module | Description |
|---------|-------------|
| carbon_tracker/ | Handles activity logging and carbon calculation |
| eco_points/ | Manages gamification and reward logic |
| impact_donations/ | Integrates with offset APIs |
| user_auth/ | Authentication and profile management |
| frontend/ | React-based UI |

---

## 📦 Folder Structure

```
ecoquest/
│
├── backend/
│   ├── app.py
│   ├── models/
│   ├── routes/
│   ├── static/
│   ├── templates/
│   └── requirements.txt
│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── .env
├── README.md
└── LICENSE
```

---

## 🌎 License
Licensed under **MIT License** — free to use and modify.

---

## 💥 Join the Movement
> “Turn your footprint into power.”  
> Play the planet-saving game with **EcoQuest** 🌱
