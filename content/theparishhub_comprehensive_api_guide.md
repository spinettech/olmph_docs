# The Parish Hub - Comprehensive API Guide

This document provides a detailed specification for every endpoint in the `theparishhub_backend`.

## 🔑 Authentication
Most endpoints require a **Bearer JWT Token** in the `Authorization` header.
`Authorization: Bearer <FIREBASE_ID_TOKEN>`

---

## 📊 Analytics & KPIs
**Base Path**: `/api/v1/analytics`

### `GET /kpis`
*   **Description**: Returns top-level performance metrics for a parish.
*   **Query Params**: `parishId` (req), `from`, `to` (optional dates).

### `GET /categories`
*   **Description**: Distribution of income by category.

---

## 👥 Parishioners
**Base Path**: `/api/v1/parishioners`

### `POST /`
*   **Description**: Register or update a member.
*   **Body**: `{ "fullName", "phone", "parishId", "email", "society" }`

---

## 🏥 Sick Calls
**Base Path**: `/api/v1/sickcall`

### `POST /`
*   **Description**: Request a priest visit for the sick.

---

## 📢 Parish Information
**Base Path**: `/api/v1/parish-info`

### `GET /announcements` (Public)
*   **Description**: Returns the latest announcements for the website.

---

## 💬 Communication
**Base Path**: `/api/v1/messages`

### `POST /whatsapp`
*   **Description**: Send a bulk template message via the WhatsApp API.
