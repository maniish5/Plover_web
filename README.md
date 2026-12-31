# Plover

Plover is a frontend-only care services app built with Next.js App Router, TypeScript, Tailwind CSS, React Hook Form, and Zod.

## Setup

1. Install Node.js.
2. Open this project in a terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Routes

- `/` redirects to `/login`
- `/login` contains the login form
- `/register` contains the account registration form

## Build

```bash
npm run build
```

## 3-Minute Video Script

Hello. This is Plover, a care services frontend.

The project uses the Next.js App Router and has no backend calls. The main folder structure is simple. The `app` folder contains the pages and global layout. The `components` folder contains reusable interface parts: the auth shell, input, button, and SVG icons. The `lib` folder contains the Zod validation schemas.

The shared layout is in `app/layout.tsx`. It sets the Plover title and loads the Atkinson Hyperlegible font. The global stylesheet keeps the application in a light theme. The root page redirects to the login page.

The login and register pages use the same shell. The shell has a white header, Plover logo, return link, pale mint background, and a white rounded card. This gives both pages a consistent design.

The reusable input component shows a label, icon, error message, and password visibility control. The button component provides the full-width amber pill style with an arrow.

Both forms use React Hook Form and Zod Resolver. React Hook Form stores the form values and submission state. Zod checks the submitted values. For register, the full name needs three characters. The mobile number must use a Nepali 97 or 98 number, with optional country code. The password needs eight characters, uppercase letter, number, and special character.

Login requires a Nepali mobile number and a password. Invalid fields show errors below the input. A valid submission shows the exact alert, "Ready to send to backend". There is no backend request.
