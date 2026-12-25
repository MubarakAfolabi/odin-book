# Odin Book

Odin Book is a full-stack social networking app for sharing posts, following people, exploring content, and chatting. It is built with Next.js 16, React 19, and Tailwind CSS 4.

## Features

- Registration and login with protected application routes
- Create posts with text and optional uploaded or linked images
- Reactions, comments, saves, and an activity feed
- Follow requests and suggested people
- Trending, latest, tagged, and people search
- Public profile pages and profile editing
- Direct message conversations
- Responsive navigation and layouts

## Tech Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide icons
- date-fns

## Prerequisites

- Node.js 20 or newer
- npm
- A running Odin Book API

## Environment Variables

Create `.env.local` in the project root:

```env
API_URL=http://localhost:8000
```

`API_URL` is the backend origin. Next.js proxies browser requests from `/api/*` to `${API_URL}/api/*` and server components use it for direct API requests.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the backend API and set `API_URL` in `.env.local`.

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000).

The `/` route redirects to `/home`. You will be redirected to `/login` when authentication is required.

## Available Scripts

```bash
npm run dev     # Start the development server
npm run build   # Create an optimized production build
npm run start   # Start the production server
npm run lint    # Run ESLint
```

## Project Structure

```text
app/                # App Router pages and layouts
components/         # Shared UI and feature components
context/            # React providers and client state
lib/                # API fetch helpers and shared types
app/globals.css     # Global styles and Tailwind theme
next.config.ts      # API proxy and Next.js configuration
```

## API Integration

The app expects backend endpoints below `/api`, including authentication, posts, profiles, follow requests, notifications, explore, and chat APIs. API requests use the browser or server cookies configured by the backend.

## Deployment

Set `API_URL` to the deployed backend origin in the hosting environment, then build and start the app:

```bash
npm run build
npm run start
```
