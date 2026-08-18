# 🎉 Celebrate — Your Moment

A premium, cinematic 3-step web experience that lets users celebrate their reel being posted. Built with Next.js, Framer Motion, and Nodemailer.

## ✨ Features

- **Cinematic Landing Page** — Premium dark UI with animated particles, gradient orbs, and elegant typography
- **Smart Details Form** — Inline validation, loading states, and polished error handling
- **Celebration Success Page** — Animated checkmark, confetti, and personalized congratulations
- **Beautiful HTML Email** — Dark-themed, responsive email that looks great on Gmail, Outlook, and Apple Mail
- **Fully Responsive** — Works beautifully from 375px mobile to 1440px+ desktop
- **Accessible** — Semantic HTML, keyboard navigation, ARIA attributes, reduced motion support
- **Secure** — SMTP credentials server-side only, input sanitization, no exposed stack traces

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Email | Nodemailer |
| Database | PostgreSQL (Drizzle ORM) — for health checks only |

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── health/route.ts          # Health check endpoint
│   │   └── send-congratulations/route.ts  # Email sending endpoint
│   ├── details/page.tsx             # User details form page
│   ├── success/page.tsx             # Success celebration page
│   ├── page.tsx                     # Landing page
│   ├── layout.tsx                   # Root layout
│   └── globals.css                  # Global styles & animations
├── components/
│   ├── AnimatedBackground.tsx       # Particles + gradient orbs
│   ├── Button.tsx                   # Premium button component
│   ├── Confetti.tsx                 # Canvas confetti animation
│   ├── InputField.tsx               # Styled input with validation
│   ├── PageTransition.tsx           # Framer Motion page wrapper
│   └── SuccessAnimation.tsx         # Animated checkmark
├── lib/
│   ├── api.ts                       # Frontend API utility
│   ├── emailTemplate.ts             # HTML email template
│   └── validation.ts                # Form validation functions
└── db/
    ├── index.ts                     # Database connection
    └── schema.ts                    # Drizzle schema
```

## 🚀 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd celebrate

# Install dependencies
npm install
```

## ⚙️ Environment Setup

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Edit `.env` and configure your SMTP settings:

```env
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your.email@gmail.com
SMTP_PASSWORD=your-app-password
FROM_NAME=Celebrate
FROM_EMAIL=your.email@gmail.com
```

> **Note:** The app works in demo mode without SMTP configuration. It will skip email sending but still complete the flow.

## 📧 Gmail SMTP Setup

### Step 1: Enable 2-Factor Authentication

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Under "How you sign in to Google", click **2-Step Verification**
3. Follow the prompts to enable it

### Step 2: Generate an App Password

1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" as the app
3. Select your device
4. Click **Generate**
5. Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

### Step 3: Configure `.env`

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your.email@gmail.com
SMTP_PASSWORD=abcdefghijklmnop
FROM_NAME=Celebrate
FROM_EMAIL=your.email@gmail.com
```

> ⚠️ **Never use your regular Gmail password.** Always use an App Password.

## 🏃 Running the App

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Production Build

```bash
npm run build
npm run start
```

## 📡 API Documentation

### `GET /api/health`

Health check endpoint.

**Response:**
```json
{
  "ok": true,
  "success": true,
  "message": "Server is running"
}
```

### `POST /api/send-congratulations`

Send a congratulations email.

**Request:**
```json
{
  "name": "John",
  "email": "john@example.com"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Congratulations email sent successfully",
  "name": "John"
}
```

**Validation Error (400):**
```json
{
  "success": false,
  "message": "Please provide a valid name and email."
}
```

**Server Error (500):**
```json
{
  "success": false,
  "message": "Unable to send the email right now. Please try again."
}
```

## 🔧 Troubleshooting

### Email not sending

1. Verify SMTP credentials in `.env`
2. For Gmail, ensure you're using an **App Password**, not your regular password
3. Check that 2FA is enabled on your Google account
4. Check server logs for specific error messages

### Form not submitting

1. Ensure the dev server is running (`npm run dev`)
2. Check browser console for network errors
3. Verify the API is responding at `/api/health`

### Success page shows "Champion" instead of name

- This happens if you navigate directly to `/success` without going through the form
- The name is stored in `sessionStorage` during the form submission flow

### Styles not loading

1. Clear your browser cache
2. Ensure Tailwind CSS is properly configured
3. Run `npm run build` to check for build errors

### "SMTP not configured" warning in logs

- This is expected if SMTP variables are not set in `.env`
- The app will skip email sending but the flow will still complete
- Configure SMTP settings to actually send emails

## 📱 Responsive Breakpoints

| Breakpoint | Target |
|-----------|--------|
| 375px | Mobile (iPhone SE) |
| 768px | Tablet (iPad) |
| 1024px | Laptop |
| 1440px+ | Desktop |

## ♿ Accessibility

- Semantic HTML elements
- Proper `aria-*` attributes
- Keyboard navigable
- Visible focus states
- `prefers-reduced-motion` respected
- Color contrast compliant

## 🔒 Security

- SMTP credentials server-side only
- Input sanitization (HTML escaping in emails)
- No raw error exposure to frontend
- `.env` excluded from version control
- Form validation on both client and server

---

Made for moments worth remembering.
