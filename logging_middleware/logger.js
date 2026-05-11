import axios from "axios";

const TOKEN = import.meta.env.VITE_TOKEN;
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