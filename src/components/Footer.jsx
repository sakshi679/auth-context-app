import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Footer() {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <footer>
      {isLoggedIn ? "Welcome, User" : "Please log in"}
    </footer>
  );
}

export default Footer;
