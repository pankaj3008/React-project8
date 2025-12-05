import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./navbar.css"

function Navbar({ onSearch }) {
  return (
    <nav className="navbar navbar-expand-xl bg-dark  navbar-dark fixed-top">
        
      <div className="container-fluid">


        
        <h1 className="navbar-brand" >
          Football Matches
        </h1>

        

       

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNavbar"
          aria-controls="offcanvasNavbar"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="offcanvas offcanvas-end pt-2 p-2"
          tabIndex="-1"
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
        >
          <div className="offcanvas-header">
            
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>

          <div className="offcanvas-body">
            <ul className="navbar-nav justify-content-end flex-grow-1 pe-3 3">

               

              <li className="nav-item">
                <Link className="nav-link" to="/home">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/favorite">
                  Favorite
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/register">
                  Register
                </Link>
              </li>

              <form className="d-flex" role="search" onSubmit={(e)=>e.preventDefault()}>
  <input
    className="form-control me-2"
    type="search"
    placeholder="Search teams or competitions..."
    onChange={(e) => onSearch(e.target.value)}
  />
  
</form>


            </ul>

            

          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
