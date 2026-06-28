# The Parish Hub Backend - Detailed Codebase Documentation

This document provides an in-depth breakdown of the `theparishhub_backend` repository. Built with **Node.js**, **Express.js**, **TypeScript**, and **MongoDB (Mongoose)**, this backend serves a dual purpose: 
1. It provides a RESTful API for the Admin Panel (`olmph_admin`).
2. It operates a complex, stateful **WhatsApp Chatbot** using the official WhatsApp Cloud API, allowing parishioners to interact with parish services natively.

---

## 🏗️ 1. Core API & Server Setup
The entry point of the server handles standard Express initialization, connecting to the database, and registering cron jobs.

*   **`src/app.ts`**: The main Express application configuration. It loads essential middleware:
    *   **Security**: `helmet()`, `cors()`, `mongoSanitize()`, and custom `xssConfig`.
    *   **Rate Limiting**: `apiRateLimiter` restricts the number of API calls.
    *   **Routing**: It mounts routes like `/api/v1/parishioners`, `/api/v1/whatsapp`, etc., directly mapping to the `routes/` directory.
    *   **Jobs Bootstrapping**: It calls `startAllJobs()` once the DB connects to schedule background tasks.
*   **`src/server.ts`**: The server bootstrapper. It establishes the MongoDB connection, connects to Redis (if used), and starts the Node HTTP server.

---

## 🤖 2. WhatsApp Bot Architecture (Deep Dive)
The most sophisticated part of the backend is the WhatsApp Chatbot. It behaves as a state machine where each user has a "Session" that tracks what step they are on in a specific "Flow".

### The Webhook Controller (`whatsapp.controller.ts`)
When a user sends a message on WhatsApp, Meta sends a POST request to the webhook located in `src/controllers/whatsapp.controller.ts`.
1.  **Extraction & Validation**: The controller extracts the user's phone number, the parish's number, and the message type (text, image, document).
2.  **Session Lookup**: It looks up the user's `Session` in MongoDB based on their phone number. If a session is older than `SESSION_TIMEOUT_MINUTES`, it expires the session. If no session exists, it creates one (defaulting to the `menu` flow or `new-user` flow if unregistered).
3.  **Media Handling**: If the user sends an image (e.g., proof of payment for a donation), it uploads the media directly to **Cloudinary** using `mediaToCloudinary.ts`, replacing the message body with the secure Cloudinary URL.
4.  **Forwarding to Engine**: Finally, it instantiates `WhatsappRobot` and passes the context to `FlowCallerService`.

### The Context Wrapper (`WhatsappRobot`)
Located in `src/core/whatsappRobot.ts`, this class wraps the user's session, phone number, and messaging services. It provides two crucial methods used across all flows:
*   `sendMessage(text)`: Abstracts the API call to Meta's WhatsApp API to send text/menus back to the user.
*   `updateSession(step, data, flow, history)`: Progresses the state machine. It increments the user's step, stores temporary payload data, or switches the user to a completely different flow.

### The Flow Router (`FlowCallerService`)
Located in `src/services/flowCallerService.ts`, this is the switchboard of the bot. Based on `session.flow` (e.g., `new-user`, `donation`, `mass-intention`), it routes the incoming `replyText` to the corresponding Flow Handler function. 
*   If the user types `/`, it forcefully resets their state to the main `menu`.

### The Flow Handlers (`src/flows/`)
Each file in `src/flows/` represents a unique user journey (a State Machine). For example, **`newUser.flow.ts`**:
*   Uses a `switch (step)` statement.
*   **Step 0**: Asks for the user's name. Updates session to Step 1.
*   **Step 1**: Validates the name. Asks for their email. Updates session to Step 2.
*   **Step n**: Once all data is collected in the session `data` object, it creates a new `User` document in MongoDB, logs the registration in `Activity`, and resets the session to `menu`.
*   Some flows (like `massIntention.ts` or `joinSociety.ts`) use a generalized `FlowEngine` class to handle steps dynamically based on JSON config objects instead of hardcoded switch statements.

---

## 🧠 3. AI & LLM Integration (`aiFlow` & GenKit)
The backend features an AI Assistant for parishioners to ask questions about their Catholic faith.
*   **`src/flows/aiflow.ts`**: When a user selects the FAQ/Faith flow, their messages are routed here.
*   It utilizes `src/ai/questions.ts` to connect to an LLM provider (like Gemini via GenKit). 
*   **Context Awareness**: `WhatsappRobot.updateSession()` saves the LLM's conversation `history` to the MongoDB session document. This array is passed back to the LLM on the next message, allowing the bot to have continuous, memory-aware conversations with the parishioner.

---

## 💾 4. Database Layer (`src/models/` & `src/db/`)
Uses Mongoose to define strict Schemas.
*   **`Session.model.ts`**: Vital for the WhatsApp bot. Tracks `phone`, `flow` (current state name), `step` (current step in the flow), `data` (temporary collected data), and `locked` (prevents race conditions if a user spams messages).
*   **`User.model.ts`**: Stores parishioner data.
*   **`Donation.model.ts` & `Transaction.model.ts`**: Track financial data.
*   **`Activity.model.ts`**: Logs admin or user actions for the dashboard activity feed.

---

## ⚙️ 5. Background Jobs (`src/jobs/`)
The backend relies heavily on cron jobs for automation.
*   **`sessionJobs.ts`**: Periodically sweeps the database to clear out abandoned WhatsApp sessions.
*   **`birthdayJobs.ts`**: Scans the `User` collection daily for parishioners whose birthdays match the current date and automatically dispatches congratulatory WhatsApp messages or SMS.
*   **`announcementJob.ts`**: Handles the scheduling and delayed dispatching of bulk SMS/WhatsApp circulars created by admins in the frontend dashboard.

---

## 🛡️ 6. Middleware (`src/middleware/`)
Protects endpoints using standard Express middleware.
*   **`authMiddleware.ts`**: Verifies JWT tokens sent from the `olmph_admin` panel. Injects the `req.user` object.
*   **`checkAdmin.ts`**: Validates role-based access.
*   **`whatsappSecurity.ts`**: Essential security check that hashes the incoming Meta webhook payload with the `APP_SECRET` to verify the request actually originated from Meta/WhatsApp, preventing spoofing attacks.

---

## 🛠️ 7. Utilities & Services
*   **`src/services/whatsappMessageService.ts`**: The actual Axios wrapper that hits the `graph.facebook.com/vXX.X/messages` API to send texts, buttons, and interactive lists to users.
*   **`src/utils/formatDayMonth.ts` & `dateHelpers.ts`**: Date parsing utilities handling various user input formats.
*   **`src/utils/logger.ts`**: Application logging setup.
