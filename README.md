# project-rora

A Nuxt 4 web app with username/password login.

**Stack:** Nuxt 4 · Nuxt UI v4 · Tailwind CSS v4 · Better Auth · Prisma 7 · PostgreSQL

## Requirements

- Node.js
- [pnpm](https://pnpm.io/)
- A PostgreSQL database

## Setup

1. Install the dependencies:

   ```bash
   pnpm install
   ```

2. Copy `.env.example` to `.env` and fill it in:

   | Variable             | Description                                                     |
   | -------------------- | --------------------------------------------------------------- |
   | `DATABASE_URL`       | PostgreSQL connection string                                    |
   | `BETTER_AUTH_SECRET` | A long random string, used to sign sessions                     |
   | `BETTER_AUTH_URL`    | The app's base URL, for example `http://localhost:3000`         |

   The app checks these variables when it starts and stops if one is missing or not valid.

3. Generate the Prisma client and apply the migrations:

   ```bash
   pnpm exec prisma generate --config prisma7.config.ts
   pnpm exec prisma migrate dev --config prisma7.config.ts
   ```

   The Prisma config file is `prisma7.config.ts`, not the default name, so every Prisma command needs `--config prisma7.config.ts`.

4. Start the development server on `http://localhost:3000`:

   ```bash
   pnpm dev
   ```

5. Create the first admin user by opening `http://localhost:3000/api/setup/admin`. This works only while no admin exists. It creates the user `administrator` with the password `password123@`. Change this password before you deploy the app anywhere.

## Scripts

| Command                         | What it does                              |
| ------------------------------- | ----------------------------------------- |
| `pnpm dev`                      | Start the development server              |
| `pnpm build`                    | Build for production                      |
| `pnpm preview`                  | Preview the production build locally      |
| `pnpm exec biome check .`         | Lint and check formatting                 |
| `pnpm exec biome check --write .` | Fix lint issues and format the code       |

## Database changes

After you change `prisma/schema.prisma`, create a migration and generate the client again:

```bash
pnpm exec prisma migrate dev --name <migration-name> --config prisma7.config.ts
```

The generated client goes in `generated/prisma/`, which is not committed. If you add a field to the `User` model, also add it to `user.additionalFields` in `server/utils/auth.ts`.

## Project structure

```text
app/
  components/layout/   Sidebar, header, and footer
  layouts/             auth (login page) and default (app shell)
  pages/               index.vue is the login page; (main)/ holds signed-in pages
  utils/auth-client.ts Better Auth client
server/
  api/auth/            Better Auth endpoints
  api/setup/admin.ts   Creates the first admin user
  utils/               auth, prisma, and env helpers
prisma/                Schema and migrations
```
