# Cloudflare deployment and D1

## Current repository target

This repository is configured as a **Cloudflare Pages project with Pages Functions**:
- Vite output: `./dist`
- Server routes: `functions/api/**`
- D1 binding: `DB`
- D1 database: `vendeplus-community-db`

The D1 binding is declared in `wrangler.toml`. The database ID is the ID created for this project:

`5e9c8962-4428-4d84-97a8-71d6800e1690`

## Important: dashboard resource type

The Cloudflare dashboard currently shows a resource named `vendeplus-community` under **Workers**, not a Pages project. A Pages Functions repository configuration is not interchangeable with a standalone Worker configuration.

Do not attach this Pages configuration to the existing Worker or deploy it until the deployment target is deliberately resolved. The safe next step is to create/select a **Pages project** connected to this repository, or explicitly migrate the application from Pages Functions to the Workers runtime. Do not do both implicitly.

## D1 binding

The Wrangler Pages configuration declares:
- Variable name: `DB`
- Database: `vendeplus-community-db`
- Migrations directory: `migrations`

`preview_database_id = "DB"` is for the local Pages development database. It does not create a second remote D1 database.

## Migrations

The migration has **not** been applied by this configuration change. Apply it only after confirming the intended Cloudflare Pages project and environment. Review the target before running a remote migration.

## Required runtime secret

The authentication endpoints also require `AUTH_RATE_LIMIT_SECRET` with at least 32 characters. Configure it as a secret in the intended Pages environment before testing authentication. Never commit the secret.

## Safety status

This repository change only records configuration. It does not:
- create or modify Cloudflare resources;
- add a dashboard binding;
- execute SQL migrations;
- deploy or publish a Worker or Pages project.
