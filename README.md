# server-delivery

Express.js REST API server for the Delivery (ZapShift) application. Supports parcel tracking, user management, rider management, Stripe payments, and Firebase Auth verification.

## Tech Stack

- **Node.js / Express.js** — REST API
- **MongoDB** — Database (Atlas)
- **Firebase Admin** — Authentication token verification
- **Stripe** — Payment processing
- **Vercel** — Serverless deployment

## Environment Variables

Create a `.env` file in the project root with the following:

```env
PORT=3000
DB_USER=<your_mongodb_username>
DB_PASS=<your_mongodb_password>
FB_SERVICE_KEY=<base64_encoded_firebase_service_account_json>
STRIPE_SECRET=<your_stripe_secret_key>
SITE_DOMAIN=<your_frontend_domain_e.g._https://yourapp.vercel.app>
```

> **FB_SERVICE_KEY** — Encode your Firebase service account JSON file to base64:
> ```bash
> # Linux/Mac
> base64 -w 0 zap-shift-firebase-adminsdk.json
> # Windows PowerShell
> [Convert]::ToBase64String([IO.File]::ReadAllBytes("zap-shift-firebase-adminsdk.json"))
> ```

## Local Development

```bash
npm install
npm run dev
```

Server runs at `http://localhost:3000`.

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Health check |
| GET/POST | `/users` | User management |
| GET/POST/PATCH | `/parcels` | Parcel management |
| GET/POST | `/payments` | Payment records |
| GET/POST/PATCH | `/riders` | Rider management |
| GET/POST | `/trackings` | Parcel tracking |

## Vercel Deployment

1. Push this repository to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Add all environment variables from `.env` in the **Vercel project settings → Environment Variables**
4. Deploy — Vercel uses `vercel.json` to route all requests to `index.js`
