import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🛡 <span>AI Fraud Shield</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Scam Detection</li>
        <li>Currency Detection</li>
        <li>AI Assistant</li>
        <li>Dashboard</li>
      </ul>
    </nav>
  );
}

export default Navbar;