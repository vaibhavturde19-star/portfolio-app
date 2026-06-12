function Navbar() {
return (
    <nav>
  <a href="#" className="logo">
    Vaibhav Turde<span>.</span>
  </a>

  <div className="menu-icon">
    ☰
  </div>

  <ul>
    <li><a href="#home" className="active">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#resume">Resume</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>

  <a href="#contact" className="nav-btn">
    Hire Me
  </a>
</nav>
   );
}

export default Navbar;