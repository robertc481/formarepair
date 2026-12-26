# Architecture

Next.js App Router application.

- `src/app` routes, metadata, inquiry API
- `src/components` presentational UI
- `src/features` interactive portfolio, services and quotation flows
- `src/content` replaceable business copy and portfolio records
- `src/lib` validation, email and utilities

Inquiry flow:

1. Client validates with React Hook Form and Zod.
2. `POST /api/inquiries` validates again, rate-limits and inspects files.
3. If `RESEND_API_KEY` is present, the server sends mail through Resend.
4. If the key is missing, development mode returns a documented non-delivery response. Production never reports a fake success.

Service selection is passed through a small client event from the offer section to the form. Existing field values are preserved.
