# AI Daily

A simple web app to learn AI basics in 5–10 minute lessons.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- **/** — Landing page with intro and "Start Learning"
- **/learning** — Lesson list, lesson content, and quiz on one page
- **/dashboard** — Progress: lessons completed, course %, streak, average quiz score

Progress is stored in the browser (localStorage). No backend required.

## Stack

Next.js 14 (App Router), React, Tailwind CSS, TypeScript.
