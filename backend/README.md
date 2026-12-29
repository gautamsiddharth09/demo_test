# Backend API

Express API with Helmet, CORS, request logging and demo exam discovery endpoints.

- Local: `npm install && npm run dev`
- Health: `GET /api/health`
- Categories: `GET /api/exam-categories`
- Exams: `GET /api/exams?q=ssc&category=government`

Render settings: Root Directory `backend`, Runtime Node, Build Command `npm install`, Start Command `npm start`, Health Check Path `/api/health`. Set `CLIENT_URL` to the deployed frontend URL after deployment. Demo API data is in-memory; no database is required for this design preview.
