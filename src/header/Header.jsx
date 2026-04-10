import "../header/header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">MyDental</div>

      <nav className="nav">
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Doctors</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>

      <button className="btn">Book Appointment</button>
    </header>
  );
}

export default Header;