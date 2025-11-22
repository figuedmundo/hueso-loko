# Tech Stack

## Frontend

| Category | Technology | Notes |
|----------|------------|-------|
| Framework | React 19 | Existing setup |
| Build Tool | Vite 7 | Existing setup, fast dev server and builds |
| Animation | Framer Motion | Existing setup, page transitions and micro-interactions |
| Styling | CSS Modules or Tailwind CSS | Component-scoped styles, recommend Tailwind for utility-first approach |
| State Management | React Context + useReducer | For cart, auth state; consider Zustand if complexity grows |
| HTTP Client | fetch API or Axios | API communication |
| Form Handling | React Hook Form | Validation, checkout forms |
| Routing | React Router v6 | Client-side routing |

## Backend

| Category | Technology | Notes |
|----------|------------|-------|
| Runtime | Node.js 20+ | LTS version |
| Framework | Express.js | Simple, well-documented, sufficient for low volume |
| API Style | REST | Standard REST endpoints, JSON responses |
| Validation | Zod | Schema validation for requests |
| Authentication | JWT | Access tokens, refresh token rotation |
| Password Hashing | bcrypt | Secure password storage |
| File Upload | Multer | Product image uploads |
| Email | Nodemailer + SendGrid | Order confirmations, password resets |

## Database

| Category | Technology | Notes |
|----------|------------|-------|
| Database | PostgreSQL | Relational, robust, free tier on most hosts |
| ORM | Prisma | Type-safe queries, migrations, schema management |
| Connection | Prisma Client | Connection pooling handled by Prisma |

## Authentication

| Approach | Details |
|----------|---------|
| Strategy | JWT-based authentication |
| Access Token | Short-lived (15 min), stored in memory |
| Refresh Token | Long-lived (7 days), HTTP-only cookie |
| Password Reset | Time-limited tokens via email |
| Admin Access | Role-based (isAdmin flag on user) |

## Payments (Bolivia)

| Method | Implementation |
|--------|----------------|
| QR Codes | Generate QR images for bank apps (Banco Union, BNB, etc.) |
| Bank Transfer | Display account details, manual confirmation by admin |
| Credit Card | Integrate with local gateway (evaluate: Pagofacil Bolivia, or international: Stripe if available) |
| Order Status | Manual confirmation for QR/transfer, automatic for card |

> Note: Bolivian payment landscape is limited. Initial MVP can use QR + transfer with manual confirmation. Credit card integration depends on available local gateways.

## Hosting & Deployment

| Category | Technology | Notes |
|----------|------------|-------|
| Frontend Hosting | Vercel | Automatic deploys from Git, edge CDN |
| Backend Hosting | Vercel Serverless or Railway | Serverless functions for API, or Railway for persistent server |
| Database Hosting | Railway or Supabase | Managed PostgreSQL with free tier |
| Image Storage | Cloudinary or Vercel Blob | Product images, optimized delivery |
| Domain | Custom domain | Configure on Vercel |

## Development Tools

| Category | Technology | Notes |
|----------|------------|-------|
| Package Manager | npm | Existing setup |
| Linting | ESLint | Existing setup, enforce code quality |
| Formatting | Prettier | Consistent code style |
| Git Hooks | Husky + lint-staged | Pre-commit linting and formatting |
| Environment Variables | dotenv | Local development, Vercel env vars for production |
| API Testing | Thunder Client or Postman | Manual API testing during development |

## Testing

| Category | Technology | Notes |
|----------|------------|-------|
| Unit Tests | Vitest | Fast, Vite-native test runner |
| Component Tests | React Testing Library | User-centric component testing |
| E2E Tests | Playwright | Critical user flows (checkout, auth) |
| API Tests | Vitest + Supertest | Backend endpoint testing |

## Monitoring & Analytics

| Category | Technology | Notes |
|----------|------------|-------|
| Error Tracking | Sentry | Frontend and backend error monitoring |
| Analytics | Vercel Analytics or Plausible | Privacy-friendly, simple metrics |
| Uptime | UptimeRobot (free) | Basic uptime monitoring |

## Project Structure (Recommended)

```
perroloko/
├── src/                    # React frontend (existing)
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── context/
│   ├── utils/
│   └── api/               # API client functions
├── api/                   # Backend (Vercel serverless) OR
├── server/                # Backend (Express app for Railway)
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── services/
│   └── utils/
├── prisma/
│   └── schema.prisma      # Database schema
├── public/
└── agent-os/              # Project documentation
```

## Key Dependencies

### Frontend (package.json)
```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "react-router-dom": "^6.x",
  "framer-motion": "^11.x",
  "react-hook-form": "^7.x",
  "zod": "^3.x",
  "@hookform/resolvers": "^3.x"
}
```

### Backend
```json
{
  "express": "^4.x",
  "@prisma/client": "^5.x",
  "prisma": "^5.x",
  "jsonwebtoken": "^9.x",
  "bcrypt": "^5.x",
  "zod": "^3.x",
  "nodemailer": "^6.x"
}
```
