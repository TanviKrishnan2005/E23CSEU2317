# Stage 1

## Problem Statement

Build a priority inbox system that displays the top important unread notifications.

Priority is determined using:
- Notification type priority
- Recency

## Priority Logic

Notifications are prioritized in this order:

1. Placement
2. Result
3. Event

A priority weight map is used:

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

The top 10 notifications are displayed.

## Approach

1. Fetch notifications using the provided API
2. Store notifications in state
3. Sort notifications using custom comparator
4. Display top notifications

## Complexity

- Fetching: O(n)
- Sorting: O(n log n)

## Future Improvements

- Real-time notification updates
- Max Heap / Priority Queue optimization
- Read/unread persistence
- User-customized priorities

---

# Stage 2

## Problem Statement

Build a responsive frontend application for the notification system created in Stage 1.

The frontend should:
- Fetch notifications from the API
- Display prioritized notifications
- Support filtering and Top N selection
- Work properly on desktop and mobile devices
- Provide a clean and user-friendly interface

## Features Implemented

The following features were implemented:

- Responsive frontend UI
- Notification filtering by type
- Top 5 / Top 10 / Top 15 selection
- Priority-based notification sorting
- Material UI based design
- Mobile responsive layout
- API integration using Axios
- Runs on localhost:3000

## Priority Logic

Notifications are prioritized in this order:

1. Placement
2. Result
3. Event

A priority weight map is used:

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

Filtered notifications are then displayed based on user selection.

## Approach

1. Fetch notifications from API using Axios
2. Store notifications using React state
3. Sort notifications based on priority and recency
4. Implement notification filtering
5. Implement Top N notification selection
6. Display notifications using Material UI cards
7. Make the frontend responsive for all screen sizes

## Technologies Used

- React.js
- Vite
- Material UI
- Axios

## Complexity

- Fetching: O(n)
- Filtering: O(n)
- Sorting: O(n log n)

## Future Improvements

- Dark mode support
- Search functionality
- Real-time updates using WebSockets
- Read/unread tracking
- Notification grouping
- User personalization