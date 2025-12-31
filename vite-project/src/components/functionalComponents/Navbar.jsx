import { Link } from "react-router-dom";
import './Navbar.css'

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/class-comp">Class Component</Link>
        </li>

        <li>
          <ol><div>Hooks
            <Link to="/use-state"><li>Use State</li></Link>
            <Link to="/use-effect"><li>Use Effect</li></Link>
            <Link to="/use-effect-api"><li>Use Effect with API</li></Link>
            <Link to="/use-ref"><li>Use Ref</li></Link>

          </div>
          </ol>
        </li>

        <li>
          <Link to="/Fun-compown">Contact</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

      </ul>
    </nav>
  );
};

export default Navbar;