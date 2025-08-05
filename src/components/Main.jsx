import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Main() {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <main>
      {isLoggedIn ? <h2>You are logged in</h2> : <h2>You are not logged in</h2>}
    </main>
  );
}

export default Main;
