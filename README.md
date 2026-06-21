# PropSpace — Property Listing App

A full-stack property listing application. Users can register, list properties for rent or
sale, browse a public feed with filters, manage their own listings privately, and update
their account profile and password.

**Stack:** React (Vite) + Tailwind CSS · Node.js + Express · MongoDB (Mongoose) · JWT auth

---

## Project structure

```
PropSpace/
├── backend/
│   ├── server.js                 # App entry point, middleware wiring
│   └── src/
│       ├── config/db.js          # MongoDB connection
│       ├── models/                # Mongoose schemas (User, Property)
│       ├── routes/                # Thin route definitions only
│       ├── controllers/           # Business logic, validation, ownership checks
│       ├── repositories/          # Direct database access (models only used here)
│       ├── middleware/            # JWT auth guard, centralized error handler
│       └── utils/                 # asyncHandler + ApiError helpers
└── frontend/
    └── src/
        ├── api/axios.js          # Axios instance with global auth interceptor
        ├── context/AuthContext.jsx
        ├── components/            # PropertyCard, FilterSidebar, InputField, route guard,
        │                          # Loading/Empty/Error state components
        └── pages/                 # Login, Register, Feed, MyListings, PropertyForm,
                                    # PropertyDetail, Profile
```

The backend follows a three-layer architecture as required: **routes** only parse params and
delegate; **controllers** hold validation and business rules (including server-side
ownership checks); **repositories** are the only layer that touches Mongoose models directly.

---

## Design notes

The UI takes a "surveyor / blueprint" visual direction rather than a generic template —
property cards are framed like blueprint index tags with corner brackets, prices are set in
a monospace face (like a spec sheet), and status is shown with a colored dot rather than a
generic badge pill. Palette: stone paper background, near-black ink, surveyor blue for
primary actions, brass for price/secondary accents, sage for "available" states.

---

## Getting started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — your MongoDB connection string (a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster works well, or `mongodb://127.0.0.1:27017/propspace` if you run MongoDB locally)
- `JWT_SECRET` — any long random string

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default. Health check: `GET /api/health`.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app runs on `http://localhost:5173` and talks to the API via `VITE_API_URL`.

---

## API reference

| Method | Endpoint                     | Auth required | Description                              |
|--------|-------------------------------|:--------------:|------------------------------------------|
| POST   | `/api/auth/register`          | No             | Create an account                        |
| POST   | `/api/auth/login`              | No             | Log in, receive a JWT                    |
| GET    | `/api/auth/me`                 | Yes            | Get the current user                     |
| PATCH  | `/api/users/me`                | Yes            | Update profile name / phone / avatar     |
| PATCH  | `/api/users/me/password`       | Yes            | Change password (requires current one)   |
| GET    | `/api/properties`              | No             | Public feed, supports query filters      |
| GET    | `/api/properties/mine`         | Yes            | Listings owned by the current user       |
| GET    | `/api/properties/:id`          | No             | Single listing detail                    |
| POST   | `/api/properties`              | Yes            | Create a listing                         |
| PUT    | `/api/properties/:id`          | Yes (owner)    | Update a listing                         |
| DELETE | `/api/properties/:id`          | Yes (owner)    | Delete a listing                         |

Public feed filters (query params): `city`, `minPrice`, `maxPrice`, `propertyType`, `purpose`.

Non-owners attempting to update or delete a listing receive `403 Forbidden` — enforced
server-side regardless of what the client sends.

### Status codes used
- `200` / `201` — success
- `400` — invalid schema / malformed input
- `401` — missing, invalid, or expired token
- `403` — valid token, but not the resource owner
- `404` — resource not found

---

## What's intentionally left for you to add

- Image upload to a real storage bucket (currently accepts an image URL directly, to keep
  the project runnable without third-party storage credentials)
- Pagination on the public feed if your listing volume grows large
- Automated tests (Jest/Supertest for the API, React Testing Library for the frontend)

See `SUBMISSION_GUIDE.md` for how to push this to GitHub and submit it.
