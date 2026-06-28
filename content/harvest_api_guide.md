# Harvest API Usage Guide

This document describes how to perform CRUD (Create, Read, Update, Delete) operations for harvest records (pledges and payments) using the Harvest API.

**Base URL:** `/v1/harvests`

**Authentication:** All requests require a valid Firebase ID Token in the `Authorization` header.
`Authorization: Bearer <TOKEN>`

---

## 1. Create a Harvest Record
Create a new harvest pledge or payment.

- **Method:** `POST`
- **URL:** `/v1/harvests`
- **Body (JSON):**
  - `userId` (required): The ID of the user.
  - `parishId` (required): The unique identifier of the parish.
  - `category` (required): One of "redeem-pledge", "pledge", "payment".
  - `amount`: The amount of the harvest contribution.
  - `phone`: Contact phone number.
  - `organisation`: Array of organisations associated with the user.
  - `purpose`: Description or purpose.
  - `status`: "pending", "successful", or "failed" (default: "pending").
  - `paymentMethod`: e.g., "transfer" (default: "transfer").

**Example Request:**
```bash
curl -X POST "http://localhost:3000/v1/harvests" \
     -H "Authorization: Bearer <YOUR_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{
       "userId": "USER_ID_123",
       "parishId": "PARISH_123",
       "category": "pledge",
       "amount": 5000,
       "phone": "08012345678",
       "purpose": "Annual Harvest Pledge"
     }'
```

---

## 2. Get All Harvests
Retrieve a list of harvest records. You can filter by parish or user.

- **Method:** `GET`
- **URL:** `/v1/harvests`
- **Query Parameters:**
  - `parishId` (optional): Filter by parish ID.
  - `userId` (optional): Filter by user ID.

**Example Request:**
```bash
curl -X GET "http://localhost:3000/v1/harvests?parishId=PARISH_123" \
     -H "Authorization: Bearer <YOUR_TOKEN>"
```

---

## 3. Get Harvest by ID
Retrieve details of a specific harvest record.

- **Method:** `GET`
- **URL:** `/v1/harvests/:id`

**Example Request:**
```bash
curl -X GET "http://localhost:3000/v1/harvests/65c8f1a2e4b0d1a2b3c4d5e6" \
     -H "Authorization: Bearer <YOUR_TOKEN>"
```

---

## 4. Update a Harvest Record
Update an existing harvest record.

- **Method:** `PUT`
- **URL:** `/v1/harvests/:id`
- **Body (JSON):** Any field to update (e.g., status, amount).

**Example Request:**
```bash
curl -X PUT "http://localhost:3000/v1/harvests/65c8f1a2e4b0d1a2b3c4d5e6" \
     -H "Authorization: Bearer <YOUR_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{
       "status": "successful",
       "amount": 6000
     }'
```

---

## 5. Delete a Harvest Record
Delete a harvest record.

- **Method:** `DELETE`
- **URL:** `/v1/harvests/:id`

**Example Request:**
```bash
curl -X DELETE "http://localhost:3000/v1/harvests/65c8f1a2e4b0d1a2b3c4d5e6" \
     -H "Authorization: Bearer <YOUR_TOKEN>"
```
