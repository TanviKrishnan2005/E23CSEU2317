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