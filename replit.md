# Kanz Bakery

## Overview
A mobile-responsive web app for Kanz Bakery, an artisan neighborhood bakery. Visitors can read the bakery's story, browse the menu by category, view item detail pages with customer ratings, leave their own ratings, and submit catering/bulk order requests.

## Architecture
- `artifacts/kanz-bakery` — React + Vite frontend (root artifact, previewPath `/`).
- `artifacts/api-server` — Express API server implementing the OpenAPI contract in `lib/api-spec/openapi.yaml`.
- `lib/db` — Drizzle schema/tables: `menu_items`, `ratings`, `catering_requests`.
- Codegen: `lib/api-zod` (Zod validation) and `lib/api-client-react` (React Query hooks) are generated from the OpenAPI spec via Orval.

## User preferences
None recorded yet.
