# MediConnect — Health Assistant App

A web-based healthcare platform that connects patients with the right doctors through lab-result analysis, AI chest X-ray pneumonia detection, and doctor recommendations.

Senior project — Lebanese International University, B.S. Computer Science & IT, Spring 2025–2026
**Authors:** Sana Fakih, Aya Sammouri · **Supervisor:** Dr. Ousama Hatoum

Live site: https://mediconnect.great-site.net/Health-App/html/index.html
Full project report: [docs/MediConnect-Report.pdf](docs/MediConnect-Report.pdf)

## Features

- **Three roles:** patients, doctors and administrators, each with their own dashboard
- **Lab test analysis:** enter lab values, see which are high, low or normal, and get a specialist recommendation
- **Chest X-ray analysis:** pneumonia detection with a CNN (Keras/TensorFlow) that runs in the browser with TensorFlow.js, so images never leave the patient's device
- **Find doctors:** search and filter by specialty, see clinic, price and experience, and read ratings and reviews
- **Doctor profiles:** doctors manage their bio, photo, availability and consultation price
- **Admin panel:** approve doctor registrations and manage patients, doctors, reviews and test reference data
- **MediBot:** a rule-based health chatbot that answers questions and guides users around the site

## Tech stack

| Area | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | PHP (REST-style API) |
| Database | MySQL |
| Server | Apache (XAMPP) |
| Machine learning | Keras, TensorFlow, TensorFlow.js |

## Project structure

```
Health-App/
├── html/        Pages (login, dashboards, lab tests, X-ray, doctors, admin)
├── css/         Stylesheets
├── js/          Shared scripts, MediBot, lab database, TensorFlow.js model
├── backend/     PHP API (auth, doctors, reviews, admin, config)
├── database/    health_app.sql (schema and seed data)
└── pneumonia-model-training.ipynb   Notebook used to train the X-ray model
docs/
└── MediConnect-Report.pdf
```

## Running locally

1. Install [XAMPP](https://www.apachefriends.org/) and start Apache and MySQL.
2. Copy the `Health-App` folder into `htdocs`.
3. In phpMyAdmin, create a database named `health_app` and import `Health-App/database/health_app.sql`.
4. Edit `Health-App/backend/config/db.php` with your database user and password.
5. Open http://localhost/Health-App/html/index.html

> The X-ray results are for information only and do not replace a doctor's diagnosis.
