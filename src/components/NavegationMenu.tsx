import { Link } from "react-router-dom";
import { Button } from "./ui/button";

function NavegationMenu() {
  return (
    <header className="px-12 py-8">
      <nav className="w-full flex justify-between items-center">
        <a
          href="#"
          className="font-family-poppins font-semibold text-xl text-amber-600"
        >
          Masterchef
        </a>

        <ul className="flex justify-between items-center gap-6">
          <Link to="/">Home</Link>
          <Link to="/users">Users</Link>
          <Link to="/about">About</Link>
          <Button className="px-6 bg-emerald-600">Login</Button>
        </ul>
      </nav>
    </header>
  );
}

export default NavegationMenu;
