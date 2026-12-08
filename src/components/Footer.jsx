import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="py-4 mt-auto border-top bg-white">
      <Container fluid className="text-center">
        <p className="mb-1 text-muted small fw-medium">
          Neuroarch Optimization — NUCES FYP
        </p>
        <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
          Muhammad Subhan Shahid • Abdul Rehman Tahir • Mirza Daniyal Ahmad | Supervisor: Dr. Anwar Shah
        </p>
      </Container>
    </footer>
  );
};

export default Footer;