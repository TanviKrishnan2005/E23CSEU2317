import axios from "axios";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJlMjNjc2V1MjMxN0BiZW5uZXR0LmVkdS5pbiIsImV4cCI6MTc3ODQ4MTc1OCwiaWF0IjoxNzc4NDgwODU4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYmIxNzk2ZWQtMzUxMS00YzdjLWIyOTctZjkyMmI2NGMxN2NlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGFudmkgbGVrc2htaSBybSIsInN1YiI6IjBhYzVjOTRjLWIwNmQtNGIwNi1iNTUyLTljM2RjNjQ5ZGI5OSJ9LCJlbWFpbCI6ImUyM2NzZXUyMzE3QGJlbm5ldHQuZWR1LmluIiwibmFtZSI6InRhbnZpIGxla3NobWkgcm0iLCJyb2xsTm8iOiJlMjNjc2V1MjMxNyIsImFjY2Vzc0NvZGUiOiJUZkR4Z3IiLCJjbGllbnRJRCI6IjBhYzVjOTRjLWIwNmQtNGIwNi1iNTUyLTljM2RjNjQ5ZGI5OSIsImNsaWVudFNlY3JldCI6IlZSWWdFRWRjUkJZeXF5cVIifQ.uFUUdASQGWoPJA8H0umjd9m4rVe3CDhelNDYb4plPQo";


export const Log = async (
  stack,
  level,
  pkg,
  message
) => {

  try {

    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log(response.data);

  } catch (err) {

    console.log(err.message);

  }
};