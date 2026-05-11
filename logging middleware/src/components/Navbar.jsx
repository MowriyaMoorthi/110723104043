import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav
      style={{
        padding: "20px",
        backgroundColor: "black"
      }}
    >

      <Link
        to="/"
        style={{
          color: "white",
          marginRight: "20px"
        }}
      >
        All Notifications
      </Link>

      <Link
        to="/priority"
        style={{
          color: "white"
        }}
      >
        Priority Notifications
      </Link>

    </nav>

  );
}

export default Navbar;
