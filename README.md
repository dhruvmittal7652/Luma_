# Smart E-Learning Platform

A full-stack React + Express e-learning platform using MongoDB Atlas through Mongoose. The project uses separate `Backend` and `Frontend` folders and JavaScript/JSX only.

## Folder structure

```text
smart-elearning-platform/
├── Backend/
│   └── src/
│       ├── config/database.js
│       ├── data/seed.json
│       └── server.js
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── lib/
│   │   └── components/
│   ├── public/
│   └── index.html
├── scripts/dev.js
├── env.example.txt
├── package.json
└── vite.config.js
```

## Add your MongoDB Atlas connection

1. Open `env.example.txt` in the project root.
2. Copy its contents.
3. Create a new root file named `.env` beside `package.json`.
4. Paste the contents into `.env`.
5. Replace `YOUR_DATABASE_USER`, `YOUR_DATABASE_PASSWORD`, and `YOUR_CLUSTER_HOST` with the values from MongoDB Atlas.

Example:

```env
MONGODB_URI=mongodb+srv://smart_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/smart_elearning?retryWrites=true&w=majority
PORT=4000
CLIENT_URL=http://localhost:3000
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

Do not put `.env` inside `Backend` or `Frontend`. Do not commit or share `.env`.

For the full Atlas and Compass walkthrough, open [MONGODB_ATLAS_COMPASS_GUIDE.md](MONGODB_ATLAS_COMPASS_GUIDE.md). The backend loads `.env` automatically using `dotenv`.

## Run the project

Open the outer `smart-elearning-platform` folder in VS Code. The terminal must be in the folder containing `package.json`.

```powershell
npm install
npm run dev
```

This starts both services:

```text
Backend API: http://localhost:4000
Frontend:    http://localhost:3000
```

Open `http://localhost:3000` in your browser.

Test the database connection at `http://localhost:4000/api/health`. In Atlas mode, a successful response contains `"database":"connected"`. Without Atlas, it contains `"database":"local-fallback"`; this still confirms that the API is running.

A successful response contains:

```json
{
  "ok": true,
  "database": "connected",
  "databaseProvider": "MongoDB Atlas"
}
```

## Demo accounts

Student:

```text
Email: devanshgarg112@gmail.com
Password: devansh
```

Admin:

```text
Email: admin@luma.local
Password: admin123
```

The student gets the learning dashboard. The admin gets a separate management dashboard with student, course, purchase, and attendance records.

## Student workflow

Students can browse courses, open the visible checkout screen, use demo or Stripe test checkout, watch protected YouTube lessons, and click **Mark attendance** below a lesson. Attendance is stored in MongoDB Atlas and displayed in the admin workspace.

Demo card:

```text
4242 4242 4242 4242
Expiry: 12/30
CVC: 123
```

## Admin workflow

Admins can view platform metrics, students, courses, purchases, and attendance. They can also publish a course with a title, instructor, category, price, description, YouTube video ID, and lessons.

For every Postman URL, header, body, and recommended test order, open [API_REFERENCE.md](API_REFERENCE.md).

## API endpoints

```text
GET  /api/health
POST /api/auth/login
POST /api/auth/register
GET  /api/courses
GET  /api/courses/:id
GET  /api/me/purchases          protected
GET  /api/me/attendance         protected
POST /api/courses/:id/checkout  protected
GET  /api/courses/:id/lessons/:lessonIndex protected
POST /api/attendance            protected
GET  /api/admin/summary         admin
GET  /api/admin/users           admin
GET  /api/admin/purchases       admin
GET  /api/admin/attendance      admin
POST /api/admin/courses         admin
POST /api/stripe/webhook
```

## Stripe test mode

Add these values to `.env` to redirect paid checkout to Stripe test mode:

```env
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
CLIENT_URL=http://localhost:3000
```

Without a Stripe key, the local demo checkout records the purchase in MongoDB Atlas.

## Troubleshooting

- `MONGODB_URI is missing`: create `.env` beside `package.json`.
- `Authentication failed`: check the Atlas database user and password. URL-encode special password characters.
- `IP not allowed`: add your current IP in Atlas Network Access.
- `ECONNREFUSED /api/...`: run `npm run dev` from the project root.
- Compass connects but the app does not: compare the Compass connection string with `MONGODB_URI`.

## Build

```powershell
npm run build
```
