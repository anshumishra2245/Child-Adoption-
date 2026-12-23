# SMARTCHILD – AI-Assisted Child Adoption Platform

SMARTCHILD is a child adoption management platform designed for a B.Tech final-year project demonstration. It brings together child welfare workflows, user authentication, applicant onboarding, AI-based support, and administrative oversight in a single India-focused application.

## Project Objective

The platform helps families, adoption officers, and administrators manage adoption-related activity in a secure and transparent way. Key workflows include:

- applicant registration and login
- adoption request submission
- child profile review and selection
- nearest adoption center matching
- admin monitoring and child record updates
- AI-powered visitor assistance
- counselling and welfare support tracking

## Current Status

This workspace includes a functional prototype with:

- a responsive login and registration frontend
- a child adoption dashboard and child listings
- FastAPI backend services
- JWT-based authentication
- demo admin user setup
- AI chat assistant endpoint
- adoption request submission connected to the frontend

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Python, FastAPI
- Database: SQLite for local development
- Security: JWT and password hashing
- AI Layer: FastAPI support endpoint for visitor assistance

## Project Structure

```bash
child_adoption_platform/
├── README.md
├── index.html
├── styles.css
├── app.js
├── .venv/
├── SmartChild/
│   ├── backend/
│   │   ├── app/
│   │   └── requirements.txt
│   └── ...
```

## Demo Accounts

### Admin login
- Email: admin@smartchild.in
- Password: admin123

### Applicant access
- Users can register a new Gmail account from the frontend.
- A demo OTP flow is available for registration verification.

## Run the Project

### 1) Activate the virtual environment

```powershell
cd "C:\Users\HP\OneDrive\Desktop\child_adoption_platform"
.\.venv\Scripts\Activate.ps1
```

### 2) Start the backend

```powershell
cd "C:\Users\HP\OneDrive\Desktop\child_adoption_platform\SmartChild\backend"
python -m uvicorn app.main:app --host 0.0.0.0 --port 8001
```

### 3) Open the frontend

Open the project root in a browser and load:

- index.html

### 4) View the API documentation

Once the backend is running, open:

- http://localhost:8001/docs
- http://localhost:8001/health

## Features Included

- User login and registration
- Role-based admin and applicant access
- Child listing and profile selection
- Nearest adoption center calculation
- Adoption request form flow
- AI chat assistant for visitor queries
- Modular backend structure for future extension

## Academic Use

This prototype is suitable for a major project viva and demo because it demonstrates:

- role-based software architecture
- secure authentication workflow
- real-world child welfare process mapping
- AI-assisted support integration
- end-to-end frontend to backend workflow

## Notes

The platform is intentionally designed as a demo-quality academic project. It can be extended with OCR-based document verification, more advanced welfare dashboards, and production-ready database integrations in future phases.
