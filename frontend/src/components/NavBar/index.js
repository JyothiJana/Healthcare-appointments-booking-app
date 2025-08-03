import { Link } from 'react-router-dom';
import './index.css'
import logo from '../../assets/logo.png';

const NavBar=()=>{
    return(
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid header">
                  <a className="navbar-brand" href="#home">
                    <img src={logo} alt="Healthy Life" className="logo" />
                  </a>
                  <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                  </button>
                  <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav m-auto">
                        <Link to="/" className='text-white active navs'>Home</Link>
                        <Link to="/" className='text-white active navs'>Doctors</Link>
                        <Link to="/services" className='text-white active navs'>Services</Link>
                        <Link to="/contact" className='text-white active navs'>Contact</Link>
                    </div>
                  </div>
                </div>
              </nav>
    )
}

export default NavBar