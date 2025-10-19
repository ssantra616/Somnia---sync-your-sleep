# Somnia

Somnia is a smart sleep synchronization web app built with Django.  
It helps users track, analyze, and optimize sleep routines through personalized insights, environment adjustments, and integrations.

## Features
- Sleep Score dashboard
- Mood and routine tracking
- “Sync It” integrations (Fitbit, Alexa, Apple/Google/Samsung Health)
- Polished UI with animated sections

## Getting Started
```bash
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver

