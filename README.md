College Discovery Platform

A comprehensive web application designed to help students discover, compare, and discuss colleges. Built with Next.js 14, Prisma, and NextAuth.js.

🚀 Features

1.  College Discovery: Browse a wide range of colleges with detailed information on courses, fees, and placements. Features include:

•
Paginated listing (10 per page).

•
Debounced search and advanced filters (State/City, Fees, Rating, Course Type).

•
Dynamic sorting and skeleton loading states.

2.  College Detail: Deep dive into specific colleges with tabs for:

•
Overview: General description and key stats.

•
Courses: Available programs, duration, and fees.

•
Placements: Historical placement data and top recruiters.

•
Reviews: Student ratings and feedback.

3.  Comparison Tool: Compare up to 3 colleges side-by-side.

•
Side-by-side comparison table.

•
LocalStorage persistence for your selection.

•
Shareable comparison links via URL parameters.

4.  Community Discussions: A robust Q&A section for the community.

•
Ask questions about campus life, admissions, and more.

•
Post answers and engage with other students.

•
Real-time updates and proper chronological sorting.

5.  User Authentication & Profiles:

•
Secure Email/Password and Google OAuth integration.

•
Protected "Saved Colleges" section to track your interests.

🛠️ Tech Stack

•
Framework: Next.js 14 (App Router)

•
Database: PostgreSQL

•
ORM: Prisma

•
Authentication: NextAuth.js

•
Styling: Tailwind CSS

•
State Management: TanStack Query (React Query)

•
Validation: Zod

📋 Prerequisites

Before you begin, ensure you have the following installed:

•
Node.js 18+

•
npm or pnpm

•
A PostgreSQL database instance (e.g., local or hosted via Neon)

⚙️ Getting Started

1. Install dependencies

Bash

npm install

2. Configure Environment Variables

Copy the .env.example to .env and fill in your details:

Plain Text

DATABASE_URL="postgresql://user:password@localhost:5432/college_db?schema=public"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"

3. Database Setup

Push the schema to your database and seed it with sample data:

Bash

npx prisma db push
npm run db:seed

4. Run the development server

Bash

npm run dev

Open http://localhost:3000 with your browser.
