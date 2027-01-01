<div align="center">
    <h1>Ethan Glenn Portfolio Site</h1>
    <img src="public\web-app-manifest-192x192.png" alt="Logo" width="100" height="100">
    <p>Welcome to my personal website project! This site is built to showcase my portfolio, and other personal information.</p>
    <p>
        <img alt="TypeScript" src="https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
        <img alt="React" src="https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=white" />
        <img alt="Next.js" src="https://img.shields.io/badge/-Next.js-000000?style=flat-square&logo=next.js&logoColor=white" />
        <img alt="Tailwind CSS" src="https://img.shields.io/badge/-Tailwind%20CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" />
        <img alt="Vercel" src="https://img.shields.io/badge/-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" />
        <img alt="shadcn/ui" src="https://img.shields.io/badge/-shadcn%2Fui-111827?style=flat-square&logo=shadcnui&logoColor=white" />
    </p>
</div>

## Features

- **Home Page**: Introduction and latest updates.
- **Portfolio**: Display of my projects and achievements.
- **Experience**: List of my work experience.
- **Blog**: Articles and posts on various topics.
- **Contact**: Form to get in touch with me.

## Technologies Used

- **React w/ TypeScript**: Library for building reactive user interfaces.
- **Next.js**: React framework for server-side rendering and file based routing system.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Vercel**: Cloud platform for static sites and serverless functions.
- **shadcn/ui**: React component library.

## Installation

1. Clone the repository:
    ```bash
    git clone https://github.com/eglenn-dev/personal-site.git
    ```
2. Navigate to the project directory:
    ```bash
    cd personal-site
    ```
3. Install dependencies:
    ```bash
    bun install
    ```
4. Start the development server:

    ```bash
    bun run dev
    ```

5. Open your browser and go to `http://localhost:3000`.

## Testing

End-to-end tests run with [Playwright](https://playwright.dev) against a production build. reCAPTCHA, Resend, GitHub, and weather requests are mocked, so no API keys are needed and no email is sent.

```bash
bunx playwright install chromium # first time only
bun run test:e2e
```

They also run in GitHub Actions on every pull request and push to `main`.

---

<div align="center">
    <p>Copyright &copy; 2026 <a href="http://ethanglenn.dev">Ethan Glenn</a>. All rights reserved.</p>
</div>
