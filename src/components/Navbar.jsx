import React from 'react';
import { Button } from '@mui/material';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg landing-navbar">
      <div className="container">

        {/* Logo */}
        <div className="navbar-brand fw-bold">
          FormNX
        </div>

        {/* Menu */}
        <ul className="navbar-nav mx-auto d-none d-lg-flex gap-4">
          <li className="nav-item">Product</li>
          <li className="nav-item">Templates</li>
          <li className="nav-item">Pricing</li>
          <li className="nav-item">Contact</li>
        </ul>

        {/* Actions */}
        <div className="d-flex align-items-center gap-3">
          <span className="login-link">Login</span>

          <Button
            variant="contained"
            size="small"
            sx={{ textTransform: 'none' }}
          >
            Create Form
          </Button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
