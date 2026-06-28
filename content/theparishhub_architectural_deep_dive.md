# The Parish Hub - Architectural Deep Dive

This document explains the internal mechanics of the `theparishhub_backend` modules.

## 🧠 Core Engine (`src/core/`)
*   **WhatsappRobot**: Manages state, sending messages, and flow transitions.
*   **FlowEngine**: Configuration-driven engine for multi-step journeys.

## 🌊 Conversational Flows (`src/flows/`)
*   **Mass Intention**: Handles booking logic, schedule checks, and payment proof.
*   **Donations**: Routes users to specific account details based on donation type.

## 🛠️ Services (`src/services/`)
*   **WhatsAppMessageService**: High-level abstraction for the Meta Graph API.
*   **Cloudinary**: Media processing and storage for receipts and events.

## 📅 Background Jobs (`src/jobs/`)
*   **Session Cleanup**: Cron-like job to clear expired sessions every 30 minutes.
*   **Announcement Alerts**: Scheduled SMS notifications for new parish bulletins.
