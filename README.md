# SLOTLY

**[Live Demo](https://slotly-booking-two.vercel.app/)** · [GitHub repository](https://github.com/P3LLATHEGR8/slotly-booking)

SLOTLY is a responsive front-end appointment-booking demonstration. Visitors
can explore services and provider profiles, select an appointment slot, enter
customer details, and review saved demo bookings. It is a portfolio project;
it is not connected to a live scheduling service.

**Developer:** [P3LLATHEGR8](https://github.com/P3LLATHEGR8)

## Key features

- Responsive homepage with service discovery, provider profiles, and a
  step-by-step overview.
- Search and category filters for the sample service catalog.
- Multi-step booking flow for service, provider, date, time, and customer
  details, with required-field and email validation.
- Locally generated booking references and a confirmation page.
- Customer dashboard for reviewing and cancelling saved demonstration
  bookings.
- Accessible navigation, form labels, validation messages, and empty states.
- Booking data is saved in the current browser using `localStorage`.

## Technology

Versions and packages below reflect the project's `package.json`.

- Next.js 16.5.1 with the App Router
- React 19.3.1 and React DOM 19.3.1
- TypeScript (`^5`)
- Tailwind CSS 4.3.3
- ESLint 10 with `eslint-config-next` 16.5.1
- `@tailwindcss/turbopack` 4.3.3

## Project structure

```text
app/
  booking/
    confirmation/[reference]/
      booking-confirmation-experience.tsx
      page.tsx
    booking-experience.tsx
    page.tsx
  dashboard/
    dashboard-experience.tsx
    page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  booking-provider.tsx
  provider-card.tsx
  service-card.tsx
  services-explorer.tsx
  site-footer.tsx
  site-header.tsx
lib/
  booking-data.ts
  booking-types.ts
  booking-utils.ts
```

## Installation and local development

Install the dependencies and start the development server from the project
root:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Available project scripts:

```bash
npm run lint
npm run build
npm run start
```

`npm run start` serves the production build; run `npm run build` first.
On Windows, these commands can also be run with `npm.cmd`.

## Demo limitations

- Services, providers, ratings, prices, and appointment slots are sample data.
- Bookings are stored only in this browser's `localStorage`; they are not
  synced to an account or another device.
- There is no backend, live calendar, external scheduling service, email or
  SMS notification, or payment processing.
- Confirming or cancelling a booking changes only its local demonstration
  state. No real appointment is created.
- Customer details entered for a demo booking remain in this browser until
  its site data is cleared.
- `package.json` does not define an automated end-to-end test script.
