# Mass Intention API Documentation

This document provides details on how to use the Mass Intention API endpoints.

## Base URL
All API endpoints are prefixed with the base URL and version:
`{{BASE_URL}}/api/v1`

---

## 1. Add Mass Intention (Public)
Submit a new mass intention request. **No authentication required** - this endpoint is public.

**Endpoint:** `/intention`  
**Method:** `POST`  
**Authentication:** None required (Public)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `name` | String | Yes | Full name of the person submitting the intention |
| `phone` | String | Yes | Contact phone number (will auto-create user if not exists) |
| `parishId` | String | Yes | ID of the parish |
| `intentionType` | String | Yes | Type of intention (e.g., "Thanksgiving", "Healing", "Repose of Soul") |
| `intentionDetails` | String | No | Additional details about the intention |
| `duration` | Number | Yes | Duration in days |
| `amount` | Number | Yes | Amount to be paid (in Naira) |
| `startDate` | String | No | Start date for the intention (ISO format) |
| `attachment` | String | No | URL or path to any attachment |

### Response
**Success (201 Created):**
```json
{
  "message": "Mass intention added successfully",
  "data": {
    "intention": {
      "_id": "...",
      "name": "John Doe",
      "phone": "+2348012345678",
      "intentionType": "Thanksgiving",
      "status": "in-progress",
      "amount": "₦5,000.00",
      "duration": "7 days",
      ...
    },
    "transaction": { ... }
  }
}
```

**Error (400 Bad Request):**
```json
{
  "message": "name is required"
}
```

---

## 2. Get Mass Intentions
Retrieve all mass intentions for a specific parish.

**Endpoint:** `/intention?parishId={parishId}`  
**Method:** `GET`  
**Authentication:** Required (Firebase Token)

### Query Parameters
| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `parishId` | String | Yes | ID of the parish |

### Response
**Success (200 OK):**
```json
{
  "count": 10,
  "data": [
    {
      "_id": "...",
      "name": "John Doe",
      "intentionType": "Thanksgiving",
      ...
    }
  ]
}
```

---

## 3. Update Mass Intention
Update an existing mass intention.

**Endpoint:** `/intention`  
**Method:** `PUT`  
**Authentication:** Required (Firebase Token)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `parishId` | String | Yes | ID of the parish |
| `userId` | String | Yes | ID of the user |
| `status` | String | No | Status of the intention |
| Additional fields | Various | No | Any other intention fields to update |

### Response
**Success (201 Created):**
```json
{
  "message": "Mass intention booked successfully",
  "data": { ... }
}
```

---

## 4. Approve Mass Intention
Approve a mass intention and send confirmation to the user.

**Endpoint:** `/intention`  
**Method:** `PATCH`  
**Authentication:** Required (Firebase Token)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | Yes | ID of the intention to approve |

### Response
**Success (201 Created):**
```json
{
  "message": "Mass intention approved successfully",
  "data": { ... }
}
```

---

## 5. Delete Mass Intention
Delete a mass intention.

**Endpoint:** `/intention`  
**Method:** `DELETE`  
**Authentication:** Required (Firebase Token)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | String | Yes | ID of the intention to delete |

### Response
**Success (200 OK):**
```json
{
  "success": true,
  "message": "Intention deleted successfully",
  "data": { ... }
}
```

---

## Authentication

### For Public Endpoints
- **POST /intention**: No authentication required

### For Protected Endpoints
All other endpoints require a Firebase authentication token in the request headers:

```
Authorization: Bearer YOUR_FIREBASE_TOKEN
```

---

## Error Codes
- `400 Bad Request`: Missing required fields or invalid data
- `401 Unauthorized`: Missing or invalid authentication token
- `404 Not Found`: Resource not found
- `405 Method Not Allowed`: Incorrect HTTP method used
- `500 Internal Server Error`: Server error
