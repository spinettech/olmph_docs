# OLMPH Admin Panel - Codebase Documentation

This document provides a comprehensive overview of the `olmph_admin` codebase structure, explaining every core module, directory, and the significant files contained within them. The application is built using **Next.js (App Router)**, **React**, **Tailwind CSS**, and likely **shadcn/ui** for UI primitives. It serves as an administrative dashboard for managing parish/church operations, including parishioners, finance, societies, and communications.

---

## 📂 Core Architecture Overview

The codebase is primarily contained within the `src/` directory. The structure is heavily feature-driven, segregating routing, data-fetching, UI components, and utility logic into distinct folders.

### 1. `src/app/` (Next.js App Router)
This directory defines the routing architecture of the application.

*   **`globals.css`**: Global stylesheet, typically containing Tailwind directives and base styling.
*   **`layout.tsx`**: The root layout wrapping the entire application.
*   **`page.tsx`**: The root landing page or redirect logic.
*   **`not-found.tsx`**: Custom 404 page for unmatched routes.
*   **`(auth)/` Route Group**: Pages accessible without authentication.
    *   `login/page.tsx`: Administrator login interface.
    *   `forgot-password/page.tsx`: Password recovery flow.
*   **`(main)/` Route Group**: The core authenticated dashboard routes.
    *   *Core Routes*: `dashboard`, `parishioners`, `users`, `administration`
    *   *Finance & Donations*: `finance`, `harvest-donations`, `family-harvest`, `thanksgiving`, `society-dues`
    *   *Parish Life*: `mass-intentions`, `societies`, `sacraments`, `sick-call`
    *   *Content & Comms*: `articles`, `announcement`, `communications`, `bulk-sms`, `whatsapp`, `media`
    *   *Settings*: `web-settings`, `inventory`, `help-center`
    *   *Each of these folders contains a `page.tsx` representing the view for that specific administrative function.*

---

### 2. `src/api/` (Data Fetching & Mutations)
This directory acts as the central hub for API interactions, split cleanly between retrieving data (queries) and modifying data (mutations), likely utilizing a library like **React Query (@tanstack/react-query)**.

*   **`query/` (Fetching Data)**
    *   Files like `analytics.ts`, `articles.ts`, `parishInfo.ts`, `society.ts`, `transactions.ts`, etc.
    *   **Purpose**: Export functions or hooks that make `GET` requests to backend endpoints to populate tables, charts, and lists in the UI.
*   **`mutation/` (Modifying Data)**
    *   Files like `article.ts`, `events.ts`, `massSchedule.ts`, `userRegistration.ts`, etc.
    *   **Purpose**: Export functions for `POST`, `PUT`, `PATCH`, and `DELETE` requests (e.g., adding a new parishioner, updating an article, or deleting a society record).

---

### 3. `src/components/` (UI Elements & Views)
The largest directory, containing all React components. It is subdivided into reusable UI primitives and feature-specific components.

*   **`ui/`**: Primitive components (often generated via shadcn/ui).
    *   *Examples*: `button.tsx`, `input.tsx`, `dialog.tsx`, `table.tsx`, `dropdown-menu.tsx`, `sidebar.tsx`, etc.
    *   **Purpose**: Highly reusable, unopinionated UI building blocks used across the entire app to maintain visual consistency.
*   **`layout/`**: Application shell components.
    *   `sidebar.tsx`, `header.tsx`, `main-container.tsx`, `page-wrapper.tsx`: Handle the outer frame of the dashboard.
*   **Feature Components** (Organized by domain):
    *   **`dashboard/`**: `stats-cards.tsx`, `donations-chart.tsx`, `activity-board.tsx` (Components specifically for the main overview dashboard).
    *   **`finance/` & `donations/`**: `analytics.tsx`, `stackedSeriesChart.tsx`, `totalDistribution.tsx` (Charts and stats for tracking parish finances).
    *   **`parishioners/`**: `parishioners-client.tsx` (The main client-side logic and table for managing parishioners).
    *   **`communications/` & `sms/` & `whatsapp/`**: Components for drafting and sending generalized or personalized messages to parishioners.
    *   **`common/`**: `reusable-table.tsx`, `reusable-searchbar.tsx` (Abstracted components used by multiple different feature pages).

---

### 4. `src/hooks/` (Custom React Hooks)
Reusable React hooks for abstracting component logic.

*   `useAuthUser.tsx`: Manages and provides the currently logged-in administrator's state and data.
*   `use-mobile.tsx`: Detects viewport width to apply mobile-specific logic or render changes.
*   `use-toast.ts`: Hook for triggering toast notifications (success/error messages) across the application.
*   `useActivity.ts`: Likely tracks user activity or fetches recent activity logs for the dashboard.

---

### 5. `src/lib/` (Libraries, Clients, & Utilities)
Third-party integrations and heavy-lifting utility functions.

*   **`firebase/`**: Contains `config.ts` (Firebase initialization) and `fetchUserProfile.ts` (authentication or profile fetching logic).
*   **`cloudinary/`**: Contains `config.ts` for handling image/media uploads to Cloudinary.
*   **`apiClients/`**: `apiRequest.ts` acts as the base wrapper (e.g., using Axios or Fetch) defining headers, interceptors, and base URLs for all API calls.
*   **`exportUtils.ts`**: Logic for exporting table data to CSV or Excel formats.
*   **`utils.ts`**: General utility file (often containing the `cn` function for merging Tailwind classes).

---

### 6. `src/context/` & `src/providers/` (Global State & App Providers)
Wrappers that inject state or configuration globally into the React component tree.

*   **`context/auth-context.tsx`**: Defines the React Context for user authentication, wrapping the app to ensure auth state is accessible everywhere.
*   **`providers/query-bootstrap.tsx`**: Initializes the React Query client, setting up caching behavior and wrapping the app in `<QueryClientProvider>`.
*   **`providers/theme-provider.tsx`**: Manages light/dark mode toggling and theme state.

---

### 7. `src/actions/` (Next.js Server Actions)
*   **`auth.action.ts`**: Contains asynchronous server-side functions specifically for authentication flows (e.g., handling server-side cookie setting or secure login processes directly within Next.js).

---

### 8. `src/helpers/` (Helper Functions)
Small, pure functions for formatting data before rendering.

*   `formatToNaira.ts`: Converts numerical values into appropriately formatted Nigerian Naira currency strings (e.g., `₦ 1,000.00`).
*   `prettydate.ts`: Formats raw date strings/timestamps into human-readable formats.
*   `detectMediaType.ts`: Analyzes file extensions or MIME types to determine if an upload is an image, video, or document.

---

### 9. `src/constants/` (Static Data)
*   `links.ts`: Defines the sidebar navigation arrays, icons, and route paths.
*   `dashboard-constant.ts` / `articles.ts`: Contains static fallback data, ENUMs, or configuration variables used across the application.

---

### 10. `src/schema/` (Validation)
*   **`index.ts`**: Contains Zod or Yup validation schemas. These are used in conjunction with forms (like react-hook-form) to ensure data like email formats, required fields, and password lengths are validated before being submitted to the `src/api/` mutations.

### 11. `src/types/` (TypeScript Definitions)
Ensures strict type-safety across the front-end.
*   `index.ts`, `parish.ts`: Defines interfaces and types for Parish objects, Society properties, and Event structures, ensuring the UI always receives the correct data shapes.
