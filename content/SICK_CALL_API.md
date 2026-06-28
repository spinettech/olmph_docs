# Sick Call API Documentation

This document provides details on how to interact with the Sick Call API.

## Base URL
The base URL for all sick call endpoints is:
`{{BASE_URL}}/api/v1/sick-call`

## Authentication
All endpoints require a valid Firebase ID token passed in the `Authorization` header.

**Header format:**
`Authorization: Bearer <YOUR_FIREBASE_ID_TOKEN>`

---

## Endpoints

### 1. Create a Sick Call
Add a new sick call record to the system.

- **URL:** `/`
- **Method:** `POST`
- **Authentication Required:** Yes
- **Request Body:**
  ```json
  {
    "fullName": "string", (Required)
    "age": "number", (Required, 0-120)
    "description": "string", (Required, min 5 chars)
    "address": "string", (Required, min 5 chars)
    "contactNumber": "string", (Required, format: +XXXXXXXXXXX)
    "parishId": "string" (Required)
  }
  ```
- **Success Response:**
  - **Code:** 201 CREATED
  - **Content:** `{ "message": "Sick call created successfully", "data": { ... } }`

### 2. Get All Sick Calls
Retrieve all sick call records in the system.

- **URL:** `/`
- **Method:** `GET`
- **Authentication Required:** Yes
- **Success Response:**
  - **Code:** 200 OK
  - **Content:** `{ "data": [ { ... }, ... ] }`

### 3. Get Sick Call by ID
Retrieve a specific sick call record by its unique database ID.

- **URL:** `/:id`
- **Method:** `GET`
- **Authentication Required:** Yes
- **Success Response:**
  - **Code:** 200 OK
  - **Content:** `{ "data": { ... } }`
- **Error Response:**
  - **Code:** 404 NOT FOUND

### 4. Get Sick Calls by Parish ID
Retrieve all sick call records for a specific parish.

- **URL:** `/parish/:parishId`
- **Method:** `GET`
- **Authentication Required:** Yes
- **Success Response:**
  - **Code:** 200 OK
  - **Content:** `{ "data": [ { ... }, ... ] }`

### 5. Update Sick Call
Update an existing sick call record.

- **URL:** `/:id`
- **Method:** `PATCH`
- **Authentication Required:** Yes
- **Request Body:** (Any field can be provided)
  ```json
  {
    "fullName": "string",
    "age": "number",
    "description": "string",
    "address": "string",
    "contactNumber": "string"
  }
  ```
- **Success Response:**
  - **Code:** 200 OK
  - **Content:** `{ "message": "Sick call updated successfully", "data": { ... } }`

### 6. Delete Sick Call
Remove a sick call record from the system.

- **URL:** `/:id`
- **Method:** `DELETE`
- **Authentication Required:** Yes
- **Success Response:**
  - **Code:** 200 OK
  - **Content:** `{ "message": "Sick call deleted successfully" }`

---

## Swagger Documentation
You can also explore and test these APIs using the interactive Swagger UI at:
`{{BASE_URL}}/api-docs`
