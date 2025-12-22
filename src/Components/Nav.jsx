import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <header>
      <h1>
        My <span>Webpage</span>
      </h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
};

export default Nav;
