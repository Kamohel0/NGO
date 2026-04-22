# NGO LMS – Weekly Deliverable Report

**Project:** NGO Learning Management System (LMS)
**Report Date:** Wednesday, 22 April 2026
**Developer:** Kamohelo
**Repository:** https://github.com/Kamohel0/NGO.git
**Live Dev Server:** http://localhost:5173

---

## Overview

This report summarises progress made this week on the NGO LMS web application — a full-featured, browser-based Learning Management System built as a functional mockup/prototype. The system is inspired by Moodle Boost and is designed for NGO use, supporting three user roles: Student, Teacher, and Administrator.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 19 + Vite |
| UI Component Library | MUI (Material UI) v9 |
| Routing | React Router v7 |
| Charts & Analytics | Recharts |
| State Management | React Context API |
| Version Control | Git + GitHub |
| Language | JavaScript (JSX) |

---

## Work Completed This Week (Mon 20 – Wed 22 April)

### 1. Full UI Redesign — Moodle Boost Theme
- Applied a professional Moodle-inspired colour theme across the entire application
- Primary blue `#0073e6`, secondary orange `#f98012`, dark sidebar `#1d2d50`
- Consistent typography using Inter font, rounded cards, subtle shadows
- Responsive layout that fills the full viewport width (fixed root CSS constraint)

### 2. Authentication Pages
- **Login Page** — split-screen layout with credentials panel and branding
- **Register Page** — split-screen with role selector (Student / Teacher / Admin)
- **Unauthorized Page** — role-based redirect on access denial

### 3. Student Module (Complete)
- **Student Dashboard** — 4 stat cards, enrolled courses panel, upcoming deadlines, recent grades
- **My Courses** — searchable course grid with category colour coding
- **Course Detail** — Moodle-style collapsible topic sidebar, video player (iframe), PDF viewer, external links, progress tracking with "Mark Complete" per lesson, **Resources tab** for downloadable materials
- **Assignments** — tabbed view (All / Pending / Submitted), sortable table
- **Grades** — grade table with average, highest score, and graded count summary
- **Profile** — 2-column layout: avatar + enrolled courses (left), account info form (right)

### 4. Teacher Module (Complete)
- **Teacher Dashboard** — 4 stat cards, My Courses panel, Recent Submissions panel
- **My Courses** — course cards with Edit, Delete, and **Resource Manager** (add/remove PDFs, links, videos per course)
- **Create Course** — 2-column form with Publishing Tips sidebar
- **Assignments** — full assignment table with course filter
- **Submissions** — tabbed grading view (All / Pending / Graded)
- **Profile** — 2-column layout: avatar + teaching stats (left), account info form (right)

### 5. Admin Module (Complete)
- **Admin Dashboard** — 4 stat cards, Enrollment Trend line chart, Courses by Category pie chart, Submissions vs Graded bar chart
- **Users** — full user table with role badges, search, add/edit/delete
- **Courses** — course management table with status chips
- **Reports & Analytics** — 4 KPI cards + 4 charts: Enrollment Trend, Users by Role (pie), Assignments Submitted vs Graded, Student Enrollment per Course (horizontal bar)
- **Profile** — 2-column layout matching Teacher profile structure

### 6. Layout & Responsiveness Fixes
- Removed `width: 1126px` root constraint — content now fills full screen width
- Fixed MUI v9 Grid API migration (`item xs md` → `size={{ xs, md }}`) across all 11 affected files
- Removed `maxWidth` constraints from all profile and form pages
- Charts increased from 240px to 300–340px height to fill viewport
- Stat cards use `alignItems="stretch"` for equal height in all dashboards
- Sidebar text and icons set to white for visibility on dark background

### 7. Data Layer
- `dummyData.js` — 5 users (2 students, 2 teachers, 1 admin), 3 courses with modules/lessons/resources, assignments with submissions
- `DataContext` — full CRUD: add/update/delete courses, enrol students, submit/grade assignments, manage resources
- `AuthContext` — login/logout, role-based session management

### 8. GitHub
- Repository initialised and all 48 source files pushed to `main` branch
- Repository: https://github.com/Kamohel0/NGO.git

---

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Student | alice@example.com | password123 |
| Teacher | carol@example.com | password123 |
| Admin | admin@example.com | admin123 |

---

## What Will Be Delivered by Friday 25 April

| Item | Description | Status |
|---|---|---|
| Backend API stub / JSON Server | Replace dummy data with a live local REST API so data persists between page refreshes | Planned |
| Assignment submission flow | Students upload/link a file and submit; teachers receive and grade it end-to-end | Planned |
| Notifications panel | Bell icon in the header shows recent activity (new grades, upcoming deadlines) | Planned |
| Mobile sidebar | Hamburger menu fully working on small screens | Planned |
| Deployment | Host the app publicly via Vercel or GitHub Pages for stakeholder review | Planned |
| Final GitHub push | Clean commit with all Friday additions | Planned |

---

## Known Limitations (Mockup Scope)

- Data is currently in-memory only — refreshing the browser resets all changes
- No real file upload; resource URLs are manually entered links
- No email notifications or real authentication (no JWT/backend)
- Video content uses placeholder YouTube embeds

---

## Summary

As of Wednesday 22 April, the full frontend mockup is functionally complete across all three user roles. All pages are styled, responsive, and interconnected through shared state. The codebase is version-controlled on GitHub. By Friday, the goal is to add data persistence, complete the submission workflow, and deploy a publicly accessible demo link for stakeholder review.
