# Parish Hub Backend API Reference

Comprehensive documentation of the API endpoints for the Parish Hub backend.

## General Information
- **API Version Prefix**: All routes are prefixed with the value of `${API_VERSION}` (e.g., `/v1`).
- **Authentication**: Most endpoints require a **Firebase Authentication Token** in the `Authorization` header as `Bearer <token>`.
- **Content-Type**:
    - `application/json` for standard requests.
    - `multipart/form-data` for endpoints involving file uploads (images).

---

## API Modules

### 1. Activities (`/activities`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/:parishId` | GET | Yes | **Param**: `parishId` | Array of Activity objects |

### 2. Analytics (`/analytics`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/kpis` | GET | Yes | **Query**: `parishId`, `from?`, `to?` | KPIs: `totalAmount`, `transactionCount`, `avgPerTransaction`, `largestCategory` |
| `/categories` | GET | Yes | **Query**: `parishId`, `from?`, `to?` | Category distribution array |
| `/transactions/recent` | GET | Yes | **Query**: `parishId`, `limit?` | List of recent transactions with donor totals |
| `/series/total` | GET | Yes | **Query**: `parishId`, `from`, `to`, `interval?` | Time-series data of total donations |
| `/series/stacked` | GET | Yes | **Query**: `parishId`, `from`, `to`, `interval?` | Time-series data stacked by category |

### 3. Transactions (`/transactions`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/parish/:parishId` | GET | Yes | **Param**: `parishId` | List of donation records with donor names and categories |

### 4. Parishioners (`/parishioners`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | POST | Yes | **Body**: `fullName`, `phone`, `parishId`, `email?`, `address?`, `dob?`, `society?`, `occupation?` | Created Parishioner (User) object |
| `/` | PATCH | Yes | **Body**: `id` (required), plus fields to update | Updated Parishioner object |
| `/` | DELETE | Yes | **Body**: `id` | Success message and deleted ID |

### 5. Thanksgiving (`/thanksgiving`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | GET | Yes | **Query**: `parishId` | List of thanksgiving bookings with user details |
| `/` | POST | Yes | **Body**: `name`, `parishId`, `purpose`, `day`, `time`, `category`, `phone` | Success message and booking data |
| `/` | DELETE | Yes | **Query**: `id` | Success message |

### 6. Mass Schedule (`/schedule`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | GET | Yes | **Query**: `parishId` | Parish mass schedule object |
| `/` | POST | Yes | **Body**: `parishId`, `schedule` | Upserted schedule object |
| `/` | PATCH | Yes | **Body**: `id`, `schedule` | Updated schedule object |

### 7. Mass Intentions (`/intention`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | GET | Yes | **Query**: `parishId` | List of mass intentions for the parish |
| `/` | POST | No | **Body**: `name`, `intentionType`, `intentionDetails`, `duration`, `amount`, `startDate`, `parishId`, `phone`, `attachment?` | Created intention and transaction objects |
| `/` | PATCH | Yes | **Body**: `id` | Updates status to `in-progress` and sends confirmation |
| `/` | PUT | Yes | **Body**: `parishId`, `userId`, `status`, plus details | Upserted intention object |
| `/` | DELETE | Yes | **Body**: `id` | Success message |

### 8. Parish Information (`/parish-info`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/announcements` | GET | No | **Query**: `parishId` | List of announcements |
| `/` | GET | Yes | **Query**: `parishId` | Full parish details, stats, and donation totals |
| `/` | PATCH | Yes | **Body**: `id`, `title?`, `announcement?`, plus other details | Updated parish info |

### 9. Parish Registration (`/register`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | POST | No | **Body**: `parishId`, `parish`, `parishPhone`, `parishPriest`, etc. | Registered parish data |

### 10. Events (`/events`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/get-all` | GET | No | **Query**: `parishId` | List of events for the parish |
| `/` | POST | Yes | **Body (Form)**: `title`, `description`, `date`, `time`, `location`, `parishId`, `image` (file) | Created event with image URL |

### 11. WhatsApp Webhook (`/whatsapp`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | GET | Meta | Verification tokens | Challenge verification |
| `/` | POST | Meta | WhatsApp Message object | Bot flow processing |

### 12. Bank Accounts (`/bank-accounts`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | POST | Yes | **Body**: `accountName`, `accountNumber`, `bankName`, `parishId`, etc. | Created bank account object |

### 13. Image Upload (`/image-url`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | POST | Yes | **Body (Form)**: `parishId`, `file` (image) | Cloudinary URL |

### 14. Messaging (`/message`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/email` | POST | Yes | **Body**: `parishId`, `email`, `subject`, `message` | Success message |
| `/sms` | POST | Yes | **Body**: `parishId`, `phoneNumber` (array), `message` | Success message |
| `/whatsapp` | POST | Yes | **Body**: `parishId`, `templateName`, `phoneNumbers` (array), `params`, `fileUrl?` | Success message |
| `/history` | GET | Yes | **Query**: `parishId` | Logs of sent messages |

### 15. User (Admin) Registration (`/user-registration`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | POST | Yes* | **Body**: `email`, `password`, `name`, `role`, `access`, `parishId` | Created Firebase user UID |

### 16. Sick Call (`/sick-call`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | POST | Yes | **Body**: `fullName`, `age`, `description`, `address`, `contactNumber`, `parishId` | Created sick call record |
| `/parish/:parishId`| GET | Yes | **Param**: `parishId` | List of sick calls for a parish |

### 17. Articles (`/articles`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | GET | No | **Query**: `parishId` | List of articles |
| `/create` | POST | Yes | **Body (Form)**: `title`, `author`, `content`, `category`, `parishId`, `image` (file) | Created article object |
| `/:id` | DELETE | Yes | **Param**: `id` | Success message |

### 18. Media Gallery (`/media`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/get-all` | GET | No | **Query**: `parishId` | List of all media |
| `/` | POST | Yes | **Body (Form)**: `name`, `description`, `category`, `parishId`, `image` (file) | Created media object |

### 19. Hero Slides (`/hero`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/:id` | GET | No | **Param**: `parishId` | List of hero slides |
| `/` | POST | Yes | **Body (Form)**: `parishId`, `title`, `description`, `aiHint`, `image` (file) | Created hero slide |

### 20. Societies (`/societies`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | GET | Yes | **Query**: `parishId` | Array of society names |
| `/` | POST | Yes | **Body**: `parishId`, `name` | Updated societies list |

### 21. Harvest Records (`/harvests`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | GET | Yes | **Query**: `parishId?` | List of harvest records |
| `/` | POST | Yes | **Body**: `userId`, `parishId`, `category`, `amount`, `phone`, etc. | Created harvest record |

### 22. User Registration (Public) (`/users`)
| Endpoint | Method | Auth | Expected Data | Return Data |
| :--- | :--- | :--- | :--- | :--- |
| `/` | POST | No | **Body**: `phone`, `fullName`, `parishId`, etc. | User object |
