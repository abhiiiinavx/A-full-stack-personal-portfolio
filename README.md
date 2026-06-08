# Full-Stack Personal Portfolio

A responsive personal portfolio with a static frontend, an Express backend, and MongoDB project storage.

## Features

- Responsive portfolio homepage with projects, skills, and contact form
- Express API endpoints for profile data, projects, and contact submissions
- MongoDB project model through Mongoose
- Automatic starter project seeding when MongoDB is connected
- Local demo fallback data when `MONGODB_URI` is not configured
- Vercel deployment configuration

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Use MongoDB

1. Copy `.env.example` to `.env`.
2. Set `MONGODB_URI` to your MongoDB connection string.
3. Run `npm run seed` to replace database contents with the starter projects.
4. Run `npm start`.

## API

- `GET /api/profile`
- `GET /api/projects`
- `POST /api/contact`

## Deploy

For Vercel:

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add the same environment variables from `.env.example`.
4. Deploy.
