# AI Resume Builder

An AI-powered resume builder that helps users create professional, job-ready resumes with intelligent content suggestions, modern templates, grammar improvement, and job-oriented recommendations.

The application combines React, Vite, Tailwind CSS, Strapi, Clerk Authentication, and GPT-based AI features to provide a simple and interactive resume-building experience.

---

## Features

* **AI-Powered Resume Generation**

  * Generate professional resume content using AI.
  * Get suggestions based on the user's role, skills, and experience.

* **Smart Resume Templates**

  * Choose from professionally designed resume templates.
  * Format resume sections automatically.

* **AI Content Suggestions**

  * Improve profile summaries, experience descriptions, and project descriptions.
  * Generate professional and impactful content.

* **Job Matching**

  * Analyze resume content based on a target job role.
  * Identify relevant skills and keywords.

* **Grammar and Content Improvement**

  * Improve grammar, clarity, and professionalism.
  * Make resume descriptions concise and ATS-friendly.

* **User Authentication**

  * Secure authentication using Clerk.
  * Manage resume-building activities securely.

* **Resume Export**

  * Generate and export completed resumes for job and internship applications.

* **Responsive Interface**

  * Designed to work across desktop, tablet, and mobile devices.

---

## Tech Stack

| Technology    | Purpose                                     |
| ------------- | ------------------------------------------- |
| React.js      | Frontend development                        |
| Vite          | Development server and build tool           |
| Tailwind CSS  | UI styling                                  |
| Strapi        | Headless CMS and backend content management |
| Clerk         | User authentication                         |
| GPT / AI APIs | AI-powered resume suggestions               |
| JavaScript    | Application logic                           |
| Git & GitHub  | Version control                             |

---

## System Workflow

```text
User Input
    |
    v
Role Analyzer
    |
    v
AI Processing
    |
    v
Resume Generator
    |
    v
Template Formatter
    |
    v
Resume Preview
    |
    v
Export Resume
```

---

## Project Structure

```text
AI-Resume-Builder/
|
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── data/
│   ├── assets/
│   └── ...
|
├── public/
|
├── .env
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

The exact folder structure may vary depending on the version of the project.

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/AI-Resume-Builder.git
```

### 2. Navigate to the Project

```bash
cd AI-Resume-Builder
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

Example:

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_OPENAI_API_KEY=your_api_key
VITE_STRAPI_API_URL=your_strapi_api_url
```

Do not commit API keys, authentication secrets, or other sensitive credentials to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

The application will normally be available at:

```text
http://localhost:5173
```

---

## Authentication

The project uses Clerk for user authentication.

Users can securely sign in and access the resume-building functionality through their authenticated account.

Before running the application, configure the required Clerk publishable key in the environment variables.

---

## AI Resume Generation

The AI module assists users in creating professional and job-oriented resume content.

### Input

```text
Job Role
Skills
Education
Experience
Projects
Achievements
```

### Processing

```text
User Information
       |
       v
Role Analysis
       |
       v
AI Prompt Generation
       |
       v
GPT Processing
       |
       v
Professional Resume Content
```

### Output

The system can generate or improve:

* Professional Summary
* Career Objective
* Project Descriptions
* Experience Descriptions
* Skill Recommendations
* Job-specific Keywords
* Resume Content Improvements

---

## Problem Statement

Creating a professional resume can be difficult for students and job seekers, especially when they are unsure how to effectively describe their skills, projects, and experiences.

Traditional resume builders mainly provide templates and formatting tools but often do not help users create meaningful, job-specific content.

The AI Resume Builder addresses this problem by combining resume templates with AI-powered content generation and job-oriented recommendations.

---

## Proposed Solution

The system provides an interactive platform where users can enter their academic, professional, and personal information.

The AI analyzes the information and generates professional content that can be incorporated into predefined resume templates.

This allows users to create a structured and professional resume with less manual effort.

---

## Main Modules

### 1. User Authentication

Handles:

* User registration
* Login
* Logout
* User session management

### 2. Resume Information

Allows users to enter:

* Personal information
* Education
* Skills
* Work experience
* Projects
* Certifications
* Achievements

### 3. AI Content Generator

Uses AI to generate and improve resume content.

### 4. Job Role Analyzer

Analyzes the selected job role and identifies relevant skills and keywords.

### 5. Resume Template Manager

Provides different layouts and designs for presenting resume information.

### 6. Resume Preview

Allows users to view their completed resume before exporting it.

### 7. Export Module

Allows the final resume to be generated for use in job and internship applications.

---

## Advantages

* Saves time when creating resumes.
* Helps users write professional descriptions.
* Provides job-oriented content suggestions.
* Reduces common grammatical mistakes.
* Provides modern resume templates.
* Helps students with limited professional experience.
* Makes resume creation easier for beginners.
* Improves ATS-oriented keyword usage.

---

## Future Enhancements

* ATS Score Analysis
* Advanced Job Matching
* Additional Resume Templates
* LinkedIn Profile Import
* Multiple Resume Versions
* Multi-language Resume Generation
* Resume Analytics
* Job Portal Integration
* Personalized Career Recommendations
* Cloud-based Resume Storage

---

## Running the Project

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Security

Make sure sensitive information is excluded from GitHub.

Add the following to `.gitignore`:

```text
.env
.env.local
node_modules/
dist/
```

Never upload:

```text
API Keys
Secret Keys
Database Credentials
Authentication Secrets
```

---

## Developer

**Noel Sabu**

B.Tech Computer Science and Engineering
Christ (Deemed to be University), Karnataka, India

### Links

* LinkedIn: https://linkedin.com/in/noel-sabu-96096529a
* GitHub: https://github.com/noelbase

---

## License

This project is developed for educational and project purposes.

You are free to modify and improve the project according to your requirements.

---

## Support

If you find this project useful, consider giving the repository a star on GitHub.

**Built with React, Vite, Tailwind CSS, Strapi, Clerk, and AI.**
