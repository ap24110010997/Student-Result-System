# Student Result System Client

React + Vite frontend for the Student Result System.

For full project setup, backend instructions, demo accounts, API routes, and deployment notes, see the root README:

```text
../README.md
```

## Scripts

Run these from the `client/` directory:

```bash
npm run dev
npm run build
npm test
```

The development server runs at:

```text
http://127.0.0.1:3000
```

During development, `/api` requests are proxied to the Express backend at `http://localhost:5002`.

For deployed environments, configure the backend URL with:

```text
VITE_API_URL=https://your-api-domain.com
```

## Main Areas

- Login and role-based app shell
- Admin result entry and dashboard management
- Student result lookup
- GPA, rank, subject analytics, and bulk marks tools
- Shared UI components, theme support, toasts, and loading states

## Build Output

Production assets are generated in:

```text
dist/
```
