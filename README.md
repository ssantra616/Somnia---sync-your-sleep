# Somnia — Smart Sleep Synchronization Web App

Somnia is a smart sleep synchronization web application designed to help users **track, understand, and improve their sleep routines** through personalized insights, behavioral patterns, and environment-aware recommendations.

The project focuses on transforming raw sleep and habit data into **clear, actionable UX**, reducing friction for users who want to improve sleep quality without managing complex dashboards or disconnected tools.

---

## Overview

Somnia supports users in building healthier sleep routines by combining data tracking, analysis, and intuitive visualization into a single experience.

The application enables users to:
- Monitor sleep consistency and quality through a centralized dashboard
- Track mood, habits, and routines alongside sleep data
- Receive personalized insights based on behavioral trends
- Integrate external health and device data into one unified view

Rather than presenting raw metrics, Somnia prioritizes **clarity, context, and usability**, helping users quickly understand what impacts their sleep and why.

---

## Core Features

### Sleep Score Dashboard
A centralized dashboard surfaces a simplified sleep score that summarizes sleep quality, consistency, and trends over time, allowing users to understand performance at a glance.

### Mood and Routine Tracking
Users can log daily mood, habits, and routines to uncover correlations between behavior and sleep outcomes.

### Personalized Insights
Somnia analyzes tracked data to identify patterns and provide tailored suggestions aimed at improving sleep consistency and recovery.

### External Health Integrations
Planned integrations include Fitbit, Alexa, and Apple/Google/Samsung Health to synchronize sleep and activity data across platforms.

### Polished, Accessible UI
The interface emphasizes visual hierarchy, smooth transitions, and clear feedback to reduce cognitive load and encourage consistent use.

---

## Design Process and UX Decisions

### Customer Problem
Many sleep-tracking tools overwhelm users with dense metrics, fragmented views, and limited context. Users struggle to translate raw data into meaningful behavioral change. Somnia addresses this by focusing on **interpretability over volume**.

### Target Users
- Students and working professionals managing irregular schedules  
- Users interested in improving sleep habits without medical complexity  
- Individuals using multiple health tools who want a unified experience  

### Design Goals
- Make sleep data easy to interpret at a glance  
- Encourage consistent engagement without overwhelming the user  
- Clearly connect routines and mood to sleep outcomes  
- Design for long-term habit formation rather than short-term tracking  

### Exploration and Iteration
Early designs emphasized detailed charts and metrics. Feedback showed that users found this overwhelming and difficult to act upon. The design evolved toward:
- A simplified sleep score as the primary anchor
- Secondary views for deeper exploration when needed
- Clear visual separation between data input and insights

### Final UX Decisions
- Prioritized high-level summaries before detailed breakdowns  
- Reduced on-screen complexity through progressive disclosure  
- Used consistent visual cues to reinforce trends and changes over time  
- Designed dashboards to support quick daily check-ins  

### Outcome
The final experience demonstrates how thoughtful UX design can make behavioral data more approachable, actionable, and sustainable. Somnia serves as a prototype for how health-focused applications can empower users through clarity rather than complexity.

---

## Implementation Overview

- Backend: Django for data modeling, processing, and validation  
- Frontend: HTML, CSS, and JavaScript with responsive layouts  
- Data Processing: Python-based analytics for trend detection and insights  
- Integrations: Planned support for wearable and smart assistant platforms  

---

## Tech Stack

| Layer | Technology |
|------|------------|
| Backend | Django (Python) |
| Frontend | HTML, CSS, JavaScript |
| Data Processing | Python, pandas |
| Database | SQLite (development) |
| Integrations (Planned) | Fitbit, Alexa, Apple Health, Google Health |
| Version Control | Git, GitHub |

---

## Future Exploration

- Usability testing focused on long-term engagement
- Expanded personalization based on chronotype and schedule
- Accessibility improvements for color contrast and readability
- Advanced visualizations for users who want deeper analysis
