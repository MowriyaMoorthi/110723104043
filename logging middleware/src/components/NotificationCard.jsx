function NotificationCard({ item }) {

  return (

    <div

      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        margin: "15px",
        padding: "15px",

        backgroundColor:
          item.viewed ? "#f1f1f1" : "white",

        boxShadow:
          "0px 2px 5px rgba(0,0,0,0.2)"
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

  );
}

export default NotificationCard;