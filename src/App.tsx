import "./App.css";
import { Link } from "react-router";

function App() {
  return (
    <>
      <section className="home-section">
        <h1>Welcome To My Web</h1>
        <div className="home-header">Still in development</div>

        <div id="home-buttons">
          <div id="profile-button" className="counter">
            <Link to="/profile">Profile Page</Link>{" "}
            {/* Use import { Link } FIRST!! */}
          </div>
          <div id="register-button" className="counter">
            <Link to="/register">Register Page</Link>{" "}
            {/* Use import { Link } FIRST!! */}
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
