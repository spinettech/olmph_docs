# OLMPH Platform - Codebase Guide (Web & Admin)

This document provides a unified technical overview of the **OLMPH Website** and **Admin Panel** codebases. Both applications share a common architecture based on the **Firebase Studio Next.js Starter**, ensuring consistency in data fetching, state management, and UI patterns.

---

## 🏗️ Shared Architecture

Both the `ollmph_website` and `olmph_admin` projects utilize the following core stack:
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui & Radix UI
- **Backend/Auth**: Firebase Integration
- **Animations**: Framer Motion

---

## 📂 Project Structure

The source code for both applications is located in the `src/` directory, following a clean, modular pattern:

### 1. `src/app/` (Routing)
Defines the page hierarchy.
- **Website**: Focused on public-facing routes (`about`, `sacraments`, `events`, `donations`).
- **Admin**: Focused on protected dashboard routes (`parishioners`, `finance`, `mass-intentions`).
- **Shared Patterns**: Both use `layout.tsx` for persistent UI shells and `globals.css` for theme tokens.

### 2. `src/api/` (Data Layers)
Handles interactions with backend services.
- **Queries**: Data fetching hooks (e.g., `src/api/query/parishInfo.ts`).
- **Mutations**: Data modification hooks (e.g., `src/api/mutation/events.ts`).

### 3. `src/components/` (UI & Feature Components)
- **`ui/`**: Low-level design system components (buttons, inputs, cards).
- **`layout/`**: Structural components like `Sidebar`, `Header`, and `Footer`.
- **Feature Folders**: Domain-specific components (e.g., `src/components/dashboard/` in Admin or `src/components/hero/` in Website).

### 4. `src/hooks/` (Reusable Logic)
- **`useAuthUser.tsx`**: Manages the logged-in user state via Firebase.
- **`use-toast.ts`**: Standardized notification system.

### 5. `src/lib/` (Core Configurations)
- **`firebase/`**: Firebase SDK initialization and utility functions.
- **`cloudinary/`**: Media management integration.
- **`apiClients/`**: Base API wrappers (Axios/Fetch configurations).

---

## 🛠️ Key Conventions

- **Type Safety**: All entities are defined in `src/types/` to ensure full TypeScript coverage across the platform.
- **Validation**: Forms are validated using Zod schemas located in `src/schema/`.
- **Formatting**: Shared helpers in `src/helpers/` handle currency (Naira), dates, and media detection.

---

## Summary
By maintaining identical directory structures and technology choices, developers can seamlessly transition between working on the public website and the internal administration tools.
