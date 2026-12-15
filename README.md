# Agent Skills Manager

Build, organize, and share powerful, reusable skills for AI agents. Agent Skills Manager brings the entire workflow together in one full-stack Next.js application—from account creation and skill authoring to private management and public discovery—backed by PostgreSQL and Prisma.

## Features

- Author skills in Markdown, then update or remove them from your dashboard.
- Control visibility by keeping skills private or publishing them to the gallery.
- Discover and explore publicly shared skills.
- Keep gallery content fresh with 60-second cache revalidation.

Powered by Next.js 16, React 19, TypeScript, Prisma 7, and PostgreSQL, with a responsive interface built using Tailwind CSS 4 and DaisyUI.

## Requirements

- Node.js `20.19+`, `22.12+`, or `24+` (required by Prisma 7)
- npm
- PostgreSQL, running locally with Docker Compose or hosted by a provider such as Neon

## Get started locally

### 1. Install project dependencies

```shell
npm ci
```

### 2. Connect your PostgreSQL database

Create `.env` from the example if you don't already have one:

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

On macOS, Linux, or Git Bash:

```shell
test -f .env || cp .env.example .env
```

Set `DATABASE_URL` in `.env` to match your database:

- **Local Docker database:** launch PostgreSQL with `docker compose up -d`. The database is `skills_db` on port `5432`. Use `postgresql://postgres:<password>@localhost:5432/skills_db?schema=public`, replacing `<password>` with `POSTGRES_PASSWORD` from `docker-compose.yml`. URL-encode special characters in the password.
- **Hosted database:** paste in your provider's connection string, preserving required SSL settings and selecting the correct database and branch.

Keep `.env` private—it is ignored by Git. Restart the development server whenever you change its database settings.

### 3. Prepare the database

```shell
npx prisma generate
npx prisma migrate deploy
```

These commands generate the Prisma Client and apply the project's committed migrations.

### 4. Launch the application

```shell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start creating skills.

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run lint` | Validate code quality with ESLint |
| `npm run build` | Compile and verify a production build |
| `npm run start` | Serve the production build |
| `npx prisma migrate dev --name <name>` | Create and apply a schema migration |
| `npx prisma studio` | Inspect and manage database records |

## Deployment

Set `DATABASE_URL` in your hosting provider's environment settings. Apply the committed migrations, build the app, and start the production server:

```shell
npx prisma migrate deploy
npm run build
npm run start
```

Protect your database credentials: never commit `.env` or put secrets in source code.

## Troubleshooting

- **Local PostgreSQL won't connect:** check `docker compose ps` and make sure `DATABASE_URL` matches the Compose settings.
- **Database tables are missing:** confirm `DATABASE_URL` points to the intended database, then run `npx prisma migrate deploy`.
- **Hosted database won't connect:** verify the provider, project/branch, database name, and required SSL settings.
- **Port `5432` is unavailable:** stop the other PostgreSQL service or change the Compose port and update `DATABASE_URL`.
