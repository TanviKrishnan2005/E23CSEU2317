  import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [notifications, setNotifications] =
    useState([]);

  const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MjMxN0BiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MTc1OCwiaWF0IjoxNzc4NDgwODU4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYmIxNzk2ZWQtMzUxMS00YzdjLWIyOTctZjkyMmI2NGMxN2NlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGFudmkgbGVrc2htaSBybSIsInN1YiI6IjBhYzVjOTRjLWIwNmQtNGIwNi1iNTUyLTljM2RjNjQ5ZGI5OSJ9LCJlbWFpbCI6ImUyM2NzZXUyMzE3QGJlbm5ldHQuZWR1LmluIiwibmFtZSI6InRhbnZpIGxla3NobWkgcm0iLCJyb2xsTm8iOiJlMjNjc2V1MjMxNyIsImFjY2Vzc0NvZGUiOiJUZkR4Z3IiLCJjbGllbnRJRCI6IjBhYzVjOTRjLWIwNmQtNGIwNi1iNTUyLTljM2RjNjQ5ZGI5OSIsImNsaWVudFNlY3JldCI6IlZSWWdFRWRjUkJZeXF5cVIifQ.uFUUdASQGWoPJA8H0umjd9m4rVe3CDhelNDYb4plPQo";
  const priorityWeight = {
    Placement: 3,
    Result: 2,
    Event: 1,
  };

  useEffect(() => {

    fetchNotifications();

  }, []);

  const fetchNotifications = async () => {

    try {

      const response = await axios.get(
        "http://4.224.186.213/evaluation-service/notifications",
        {
          headers: {
            Authorization: `Bearer ${TOKEN}`,
          },
        }
      );

      const allNotifications =
        response.data.notifications || [];

      allNotifications.sort((a, b) => {

        const weightA =
          priorityWeight[a.Type] || 0;

        const weightB =
          priorityWeight[b.Type] || 0;

        const weightDifference =
          weightB - weightA;

        if (weightDifference !== 0) {
          return weightDifference;
        }

        return (
          new Date(b.Timestamp) -
          new Date(a.Timestamp)
        );
      });

      setNotifications(
        allNotifications.slice(0, 10)
      );

    } catch (err) {

      console.log(err);

    }
  };

  return (

    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
      }}
    >

      <h1>Top Notifications</h1>

      {notifications.map((notification, index) => (

        <div
          key={notification.ID || index}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >

          <h3>
            {notification.Type}
          </h3>

          <p>
            {notification.Message}
          </p>

          <small>
            {notification.Timestamp}
          </small>

        </div>

      ))}

    </div>
  );
}

export default App;