# User Registration API Documentation

This document provides details on how to use the User Registration API for self-registration.

## Base URL
All API endpoints are prefixed with the base URL and version:
`{{BASE_URL}}/api/v1`

---

## User Self-Registration
Allows users to register themselves in the system. **No authentication required** - this endpoint is public.

**Endpoint:** `/users`  
**Method:** `POST`  
**Authentication:** None required (Public)

### Request Body
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `phone` | String | Yes | User's phone number (must be unique) |
| `fullName` | String | Yes | User's full name |
| `parishId` | String | Yes | ID of the parish the user belongs to |
| `email` | String | No | User's email address |
| `dob` | String | No | Date of birth (any string format) |
| `address` | String | No | Physical address |
| `society` | Array[String] | No | List of societies the user belongs to |
| `occupation` | String | No | User's occupation |
| `family` | Array[Object] | No | Family members (see structure below) |

#### Family Member Object Structure
```json
{
  "fullName": "string (required)",
  "age": "number (required)",
  "relationship": "string (required)",
  "dob": "string (required)"
}
```

### Request Example
```json
{
  "phone": "+2348012345678",
  "fullName": "John Doe",
  "parishId": "OLMPH-001",
  "email": "john.doe@example.com",
  "dob": "1990-01-15",
  "address": "123 Main Street, Lagos",
  "society": ["Knights of St. Mulumba", "Legion of Mary"],
  "occupation": "Software Engineer",
  "family": [
    {
      "fullName": "Jane Doe",
      "age": 28,
      "relationship": "Spouse",
      "dob": "1995-03-20"
    },
    {
      "fullName": "Jimmy Doe",
      "age": 5,
      "relationship": "Child",
      "dob": "2019-07-10"
    }
  ]
}
```

### Response
**Success (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "_id": "...",
    "phone": "+2348012345678",
    "fullName": "John Doe",
    "parishId": "OLMPH-001",
    "email": "john.doe@example.com",
    "registeredVia": "web",
    "createdAt": "2026-02-15T04:46:58.000Z",
    "updatedAt": "2026-02-15T04:46:58.000Z",
    ...
  }
}
```

**Error (400 Bad Request) - Missing Required Fields:**
```json
{
  "message": "phone, fullName, and parishId are required"
}
```

**Error (409 Conflict) - Duplicate Phone Number:**
```json
{
  "message": "A user with this phone number already exists"
}
```

**Error (500 Internal Server Error):**
```json
{
  "message": "Internal Server Error",
  "error": "Error details..."
}
```

---

## Notes

### Auto-Update Behavior
- If a user with the same phone number already exists, the system will **update** the `updatedAt` timestamp but **will not** overwrite existing data.
- The `createOrUpdateUser` method uses `$setOnInsert`, which only sets values on initial creation.

### Registration Source
- All users registered through this API will have `registeredVia` set to `"web"`.

### Phone Number Format
- Phone numbers should include the country code (e.g., `+234` for Nigeria).
- The system will trim whitespace from phone numbers.

---

## Error Codes
- `400 Bad Request`: Missing required fields or invalid data
- `405 Method Not Allowed`: Incorrect HTTP method used
- `409 Conflict`: Phone number already exists
- `500 Internal Server Error`: Server error
