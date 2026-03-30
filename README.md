# Boundless Moments

Photography portfolio site built with React + Vite.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open the URL printed in terminal (usually http://localhost:5173).

## Admin login

Admin page route: `/admin`

Default demo credentials:

- Username: `admin`
- Password: `admin123`

## Use your own credentials

Create a `.env` file in the project root and add:

```env
VITE_ADMIN_USERNAME=your_username
VITE_ADMIN_PASSWORD=your_password
```

Then restart the dev server (`npm run dev`) and log in with those values.

Note: this is a frontend-only demo login. Credentials are exposed in the client bundle and are not secure for production. For real security, move authentication to a backend API.
