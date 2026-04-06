## KitchSort API Contract (Draft)

Base URL (local dev): `http://localhost:4000`

All requests should include mock auth headers:

- `x-user-id`: string (e.g. `employer-1`, `freelancer-1`)
- `x-user-role`: `"EMPLOYER"` or `"FREELANCER"`

---

### POST /freelancers/profile

Create or update a freelancer profile.

**Headers**

- `x-user-role: FREELANCER`

**Request body**

```json
{
  "skills": ["Chef", "Barista"],
  "pastGig": "Shift Manager at TWFS Cafe",
  "name": "Priya",
  "yearsExperience": 3,
  "preferredAreas": ["Bandra West"]
}
```

**Response 200**

```json
{
  "id": "freelancer-1",
  "skills": ["Chef", "Barista"],
  "pastGig": "Shift Manager at TWFS Cafe",
  "name": "Priya",
  "yearsExperience": 3,
  "preferredAreas": ["Bandra West"],
  "createdAt": "2026-03-10T10:00:00.000Z"
}
```

---

### POST /jobs

Create a new job / shift from an employer.

**Headers**

- `x-user-role: EMPLOYER`

**Request body**

```json
{
  "role": "Chef",
  "venueName": "TWFS Cafe",
  "location": "Bandra West, Mumbai",
  "shiftTime": "Today • 18:00 - 22:00",
  "hourlyRate": 800,
  "notes": "Black shirt, comfortable shoes",
  "notifyNearby": true
}
```

**Response 201**

```json
{
  "id": "job-1",
  "status": "OPEN",
  "role": "Chef",
  "venueName": "TWFS Cafe",
  "location": "Bandra West, Mumbai",
  "shiftTime": "Today • 18:00 - 22:00",
  "hourlyRate": 800,
  "notes": "Black shirt, comfortable shoes",
  "createdBy": "employer-1",
  "createdAt": "2026-03-10T10:05:00.000Z"
}
```

---

### GET /jobs/nearby

List open jobs for freelancers (basic implementation returns all OPEN jobs; later can filter by lat/lng).

**Query params (optional for now)**

- `lat`, `lng`: numbers

**Response 200**

```json
[
  {
    "id": "job-1",
    "role": "Chef",
    "venueName": "TWFS Cafe",
    "location": "Bandra West, Mumbai",
    "shiftTime": "Today • 18:00 - 22:00",
    "hourlyRate": 800,
    "status": "OPEN"
  }
]
```

---

### POST /jobs/:id/apply

Freelancer applies to a job.

**Headers**

- `x-user-role: FREELANCER`

**Request body**

```json
{
  "note": "Available from 6 PM, 3 years experience"
}
```

**Response 200**

```json
{
  "jobId": "job-1",
  "freelancerId": "freelancer-1",
  "status": "APPLIED"
}
```

---

### POST /jobs/:id/checkout

Employer approves hours and triggers payout into freelancer wallet.

**Headers**

- `x-user-role: EMPLOYER`

**Request body**

```json
{
  "freelancerId": "freelancer-1",
  "approvedHours": 4,
  "hourlyRate": 250
}
```

**Response 200**

```json
{
  "jobId": "job-1",
  "freelancerId": "freelancer-1",
  "amountCredited": 1000,
  "status": "PAID"
}
```

---

### GET /wallet/summary

Return freelancer wallet balance and earnings grouped by date and month.

**Headers**

- `x-user-role: FREELANCER`

**Response 200**

```json
{
  "availableBalance": 12450,
  "daily": [
    { "date": "2026-03-10", "label": "10 Mar 2026", "shift": "Dinner Rush – Chef", "amount": 3200 }
  ],
  "monthly": [
    { "month": "2026-03", "label": "March 2026", "shifts": 8, "amount": 16800 }
  ]
}
```

---

### POST /wallet/redeem

Create a payout request from wallet balance to UPI or card.

**Headers**

- `x-user-role: FREELANCER`

**Request body**

```json
{
  "method": "UPI",
  "amount": 2000,
  "upiId": "name@upi"
}
```

or

```json
{
  "method": "CARD",
  "amount": 2000,
  "cardLast4": "4242"
}
```

**Response 202**

```json
{
  "payoutId": "payout-1",
  "status": "PENDING"
}
```

---

### POST /jobs/:id/location

Store a latest location ping for a job.

**Headers**

- `x-user-role: FREELANCER`

**Request body**

```json
{
  "lat": 19.062,
  "lng": 72.834,
  "accuracy": 20
}
```

**Response 200**

```json
{
  "jobId": "job-1",
  "lat": 19.062,
  "lng": 72.834,
  "accuracy": 20,
  "updatedAt": "2026-03-10T10:20:00.000Z"
}
```

---

### GET /jobs/:id/location

Get the last known location for a job/worker (for employer map view).

**Response 200**

```json
{
  "jobId": "job-1",
  "lat": 19.062,
  "lng": 72.834,
  "accuracy": 20,
  "updatedAt": "2026-03-10T10:20:00.000Z"
}
```

