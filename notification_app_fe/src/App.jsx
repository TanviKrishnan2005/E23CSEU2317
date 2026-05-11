import { useEffect, useState } from "react";
import axios from "axios";

import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  MenuItem,
  Select,
} from "@mui/material";

function App() {

  const [notifications, setNotifications] =
    useState([]);

  const [filter, setFilter] =
    useState("All");

  const [limit, setLimit] =
    useState(10);

  const TOKEN = import.meta.env.VITE_TOKEN;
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

        if (weightB !== weightA) {
          return weightB - weightA;
        }

        return (
          new Date(b.Timestamp) -
          new Date(a.Timestamp)
        );
      });

      setNotifications(allNotifications);

    } catch (err) {

      console.log(err);

    }
  };

  const filteredNotifications =
    notifications.filter((notification) => {

      if (filter === "All") {
        return true;
      }

      return notification.Type === filter;
    });

  const topNotifications =
    filteredNotifications.slice(0, limit);

  return (

    <Container
      maxWidth="md"
      style={{ marginTop: "30px" }}
    >

      <Typography
        variant="h3"
        align="center"
        gutterBottom
      >
        Priority Notifications
      </Typography>

      <Grid
        container
        spacing={2}
        style={{ marginBottom: "20px" }}
      >

        <Grid item xs={6}>

          <Select
            fullWidth
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >

            <MenuItem value="All">
              All
            </MenuItem>

            <MenuItem value="Placement">
              Placement
            </MenuItem>

            <MenuItem value="Result">
              Result
            </MenuItem>

            <MenuItem value="Event">
              Event
            </MenuItem>

          </Select>

        </Grid>

        <Grid item xs={6}>

          <Select
            fullWidth
            value={limit}
            onChange={(e) =>
              setLimit(e.target.value)
            }
          >

            <MenuItem value={5}>
              Top 5
            </MenuItem>

            <MenuItem value={10}>
              Top 10
            </MenuItem>

            <MenuItem value={15}>
              Top 15
            </MenuItem>

          </Select>

        </Grid>

      </Grid>

      <Grid container spacing={3}>

        {topNotifications.map(
          (notification, index) => (

            <Grid
              item
              xs={12}
              key={notification.ID || index}
            >

              <Card
                sx={{
                  borderLeft:
                    notification.Type ===
                    "Placement"
                      ? "8px solid green"
                      : notification.Type ===
                        "Result"
                      ? "8px solid blue"
                      : "8px solid orange",

                  opacity:
                    index < 3 ? 1 : 0.7,
                }}
              >

                <CardContent>

                  <Typography variant="h5">
                    {notification.Type}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{ marginTop: 1 }}
                  >
                    {notification.Message}
                  </Typography>

                  <Typography
                    variant="caption"
                  >
                    {notification.Timestamp}
                  </Typography>

                </CardContent>

              </Card>

            </Grid>

          )
        )}

      </Grid>

    </Container>

  );
}

export default App;