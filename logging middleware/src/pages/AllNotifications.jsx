import { useEffect, useState } from "react";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Fetching Notifications...");
    console.log("API URL:", import.meta.env.VITE_API_URL);
    console.log("API Token exists:", !!import.meta.env.VITE_API_TOKEN);

    fetch(import.meta.env.VITE_API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`
      }
    })
      .then((res) => {
        console.log("Response status:", res.status);
        console.log("Response headers:", res.headers);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
        if (data && Array.isArray(data.notifications)) {
          setNotifications(data.notifications);
        } else {
          setError("Invalid data format received");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div>
        <h1>All Notifications</h1>
        <p>Loading notifications...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>All Notifications</h1>
        <p>Error loading notifications: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>All Notifications</h1>
      {notifications.length === 0 ? (
        <p>No notifications found.</p>
      ) : (
        notifications.map((item) => (
          <div
            key={item.ID}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
              backgroundColor: item.viewed ? "lightgray" : "white",
              boxShadow:"0px 2px 5px rgba(0,0,0,0.2)"
            }}
          >
            <h3>{item.Type}</h3>
            <p>{item.Message}</p>
            <small>{item.Timestamp}</small>
            <p>
  Status:
  {item.viewed ? " Viewed" : " New"}
</p>
          </div>
        ))
      )}
    </div>
  );
}

export default AllNotifications;