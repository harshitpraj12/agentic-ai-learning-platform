# EduAgent Frontend

A zone-based React + Vite scaffold for the Agentic AI Learning Platform.

## Prerequisites
- Node.js 20 LTS (18+ should work with this Vite setup)
- npm
- Git

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```
On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed.

## Design direction
Palette inspired by the supplied reference: ink navy `#1a2039`, muted brass `#b0a36e`, soft gray `#d9d8da`, and near-white `#f6f6f7`. Use generous whitespace, editorial typography, subtle borders, warm brass highlights, motion used purposefully, and a persistent light/dark theme toggle.

## Zones
- General: public pages, catalog, resources, roadmaps and authentication
- Student: learning dashboard, AI tutor, courses, quizzes, planner and progress
- Admin: content, users, analytics and AI monitoring

Most feature modules are intentionally placeholders so we can implement and verify each zone step by step. Do not treat this scaffold as a completed frontend or connect it to a backend before API contracts are agreed.
