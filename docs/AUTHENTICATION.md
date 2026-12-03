# CLEANIX Authentication

## Routes
- `/login` — Email/password sign-in with UZ/RU switcher
- `/register` — Registration with `+998` phone normalization and 12+ char password strength feedback
- `/verify-email` — Email confirmation instructions and 60s-cooldown resend
- `/forgot-password` — Neutral password recovery request
- `/reset-password` — Recovery session password update
- `/auth/callback` — PKCE code exchange with allowlisted redirect destinations

## Supabase Dashboard Settings Required
- **Site URL**: `http://localhost:3000` (local) / production domain
- **Redirect URLs**: `http://localhost:3000/auth/callback`
- **Email Confirmation**: Enabled
- **Minimum Password Length**: 12 characters
