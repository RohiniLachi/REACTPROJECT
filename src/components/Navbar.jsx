import {Link} from"react-router-dom";
import"../styles/navbar.css";

function Navbar(){
    return(
        <nav className="navbar">
            <Link to="/">home</Link>
              <Link to="/jobs">jobs</Link>
                <Link to="/login">login</Link>
                  <Link to="/register">register</Link>
                    <Link to="/contact">contact</Link>
                      <Link to="/logout">logout</Link>
        </nav>
    );
}
export default Navbar;