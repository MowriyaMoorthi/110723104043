import { useEffect, useState } from "react";

function PriorityNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
        // filter important notifications
        if (data && Array.isArray(data.notifications)) {
          const filteredNotifications = data.notifications.filter(
            (item) => item.Type === "urgent" || item.Type === "warning"
          );
          setNotifications(filteredNotifications);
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
        <h1>Priority Notifications</h1>
        <p>Loading notifications...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Priority Notifications</h1>
        <p>Error loading notifications: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Priority Notifications</h1>
      {notifications.length === 0 ? (
        <p>No priority notifications found.</p>
      ) : (
        notifications.map((item) => (
          <div
            key={item.ID}
            style={{
              border: "2px solid red",
              margin: "10px",
              padding: "10px"
            }}
          >
            <h3>{item.Type}</h3>
            <p>{item.Message}</p>
            <small>{item.Timestamp}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default PriorityNotifications;