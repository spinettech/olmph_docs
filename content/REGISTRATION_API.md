# Registration API Documentation

This document provides details on how to use the various registration APIs available in The Parish Hub backend.

## Base URL
All API endpoints are prefixed with the base URL and version:
`{{BASE_URL}}/api/v1`

---

## 1. Parish Registration
Used to register or update a parish record.

**Endpoint:** `/register`  
**Method:** `POST`  
**Authentication:** None required (Public)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `parishId` | String | Yes | Unique identifier for the parish (e.g., "OLMPH-001") |
| `parish` | String | Yes | Name of the parish |
| `parishPhone` | String | Yes | Official phone number |
| `parishPriest` | String | Yes | Name of the Parish Priest |
| `parishAddress` | String | Yes | Physical address |
| `parishEmail` | String | Yes | Official email address |
| `parishWebsite` | String | Yes | Parish website URL |

### Response
**Success (200 OK):**
```json
{
  "success": true,
  "message": "Parish registered successfully",
  "parish": { ... }
}
```

**Conflict (409 Conflict) - Parish already exists:**
```json
{
  "message": "This parish already exists."
}
```

---

## 2. User / Role Registration
Used by administrators to create new users (Admins, Editors, etc.) with specific access rights.

**Endpoint:** `/user-registration`  
**Method:** `POST`  
**Authentication:** Required (Firebase Token + Admin Privileges)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `email` | String | Yes | User's email |
| `password` | String | Yes | Initial password (min 6 characters) |
| `name` | String | Yes | Full name of the user |
| `role` | String | Yes | One of: `"admin"`, `"editor"`, `"user"` |
| `parishId` | String | Yes | ID of the parish the user belongs to |
| `access` | Array[String]| Yes | List of modules user has access to |

### Response
**Success (211 Created):**
```json
{
  "message": "User created successfully",
  "uid": "FIREBASE_UID"
}
```

---

## 3. Parishioner Registration
Used to register a new member of a parish.

**Endpoint:** `/parishioners`  
**Method:** `POST`  
**Authentication:** Required (Firebase Token)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `fullName` | String | Yes | Parishioner's full name |
| `phone` | String | Yes | Phone number |
| `parishId` | String | Yes | ID of the parish they are joining |
| `email` | String | No | Parishioner's email |

### Response
**Success (201 Created):**
```json
{
  "success": true,
  "message": "Parishioner created successfully",
  "data": { ... }
}
```

---

## Error Codes
- `400 Bad Request`: Missing required fields or invalid data.
- `401 Unauthorized`: Missing or invalid authentication token.
- `403 Forbidden`: Authenticated user lacks sufficient permissions (e.g., not an Admin).
- `405 Method Not Allowed`: Incorrect HTTP method used.
- `500 Server Error`: Internal server error.
