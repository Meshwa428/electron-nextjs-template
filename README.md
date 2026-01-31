# Electron + Next.js + SQLite Template

This is a minimal boilerplate for building high-performance desktop applications using Electron, Next.js, and Better-SQLite3.

## Features

- **Electron**: Latest version for cross-platform desktop integration.
- **Next.js**: React framework for the UI (App Router).
- **SQLite**: Local database using `better-sqlite3`.
- **TypeScript**: Full type safety.
- **Tailwind CSS**: For styling (with `shadcn/ui` components).
- **Migration System**: Built-in SQL migration runner.

## Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run in Development Mode:**
    ```bash
    npm run dev
    ```
    This concurrently runs the Next.js dev server and the Electron main process.

3.  **Build for Production:**
    ```bash
    npm run electron:build
    ```
    The output will be in the `dist` directory.

## Project Structure

-   `electron/`: Main process code, database logic, and migrations.
-   `src/app/`: Next.js App Router pages.
-   `src/components/`: UI components.
-   `src/lib/`: Utility functions.

## Database

The database is initialized in `electron/database/db.ts`.
Migrations are stored in `electron/database/migrations/`.
To create a new migration, add a `.sql` file to that directory.