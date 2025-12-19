import { useState } from "react";
import { Link } from "react-router-dom";
import { subscribeNewsletter } from "../services/api";
import "./NavBar.css";

export default function NavBar() {
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e) => {
    e && e.preventDefault();
    try {
      await subscribeNewsletter(email);
      alert("Subscribed");
      setEmail("");
    } catch (err) {
      console.error(err);
      alert("Subscription failed");
    }
  };

  return (
    <nav className="navbar">
      <div className="logo">My Company</div>
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/projects">Projects</Link>
        </li>
        <li>
          <Link to="/services">Services</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <Link to="/admin">Admin</Link>
        </li>
      </ul>

      <form className="newsletter" onSubmit={handleSubscribe}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Subscribe</button>
      </form>
    </nav>
  );
}
