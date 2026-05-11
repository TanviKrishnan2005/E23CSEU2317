# Priority Notification Frontend

A responsive React frontend application built for managing and prioritizing notifications using the provided API.

The application fetches notifications, sorts them based on priority and recency, and displays them in a clean responsive interface.

---

# Features

- Fetch notifications from API
- Priority-based notification sorting
- Filter notifications by type
- Top 5 / Top 10 / Top 15 notifications
- Responsive frontend design
- Material UI based interface
- Mobile and desktop responsive layout
- Runs on localhost:3000

---

# Priority Logic

Notifications are prioritized in the following order:

1. Placement
2. Result
3. Event

Priority weights used:

```js
{
  Placement: 3,
  Result: 2,
  Event: 1
}
```

Notifications are sorted:
1. By priority weight
2. By latest timestamp

---

# Technologies Used

- React.js
- Vite
- Material UI
- Axios

---

# Installation

Clone the repository:

```bash
git clone <repo-link>
```

Navigate to frontend folder:

```bash
cd notification_app_fe
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

Open in browser:

```txt
http://localhost:3000
```

---

---


# Project Structure

```txt
logging_middleware/
notification_app_fe/
notification_app_be/
notification_system_design.md
screenshots/
```

---

# Author

Tanvi Lekshmi RM  
E23CSEU2317