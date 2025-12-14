import React from 'react';
import { Button } from '@mui/material';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container text-center">

        <h1>
          Your most affordable <br />
          <span>Registration form builder</span>
        </h1>

        <p className="hero-subtitle">
          Create online forms with ease. Build secure, smart and
          beautiful forms for your business in minutes.
        </p>

        <div className="hero-actions">
          <Button
            variant="contained"
            sx={{ textTransform: 'none' }}
          >
            Create Free Form
          </Button>

          <Button
            variant="outlined"
            sx={{ textTransform: 'none' }}
          >
            View Templates
          </Button>
        </div>

        {/* Trust badges */}
        <div className="hero-trust">
          <span>✔ No Credit Card Required</span>
          <span>✔ Free Forever Plan</span>
          <span>✔ GDPR Compliant</span>
          <span>✔ Trusted by teams worldwide</span>
        </div>

      </div>
    </section>
  );
};

export default Hero;
