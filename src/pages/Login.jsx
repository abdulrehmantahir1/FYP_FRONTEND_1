import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaBrain, FaEnvelope, FaLock } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    // Simulate network delay
    setTimeout(() => {
      login(email, password);
      navigate('/');
    }, 800);
  };

    return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      {/* Left Side - Branding */}
      <div 
        className="d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5" 
        style={{ width: '50%', background: 'linear-gradient(135deg, #0f172a 0%, #1393A7  100%)' }}
      >
<img
     src="/image.png"
     alt="Neuroarch Logo"
     style={{
     width: '80px',
     height: '80px',
     objectFit: 'contain',
     marginRight: '10px'
  }}
  ></img>     
        <h1 className="fw-bold mb-3 text-center">Neuroarch Optimization</h1>
        <p className="text-center opacity-75 fs-5" style={{ maxWidth: '400px' }}>
          Automate Neural Architecture Search for Edge Devices with Hardware-Aware Pruning and RL Control.
        </p>
      </div>

      {/* Right Side - Form */}
      <div className="d-flex align-items-center justify-content-center bg-white" style={{ width: '100%', minWidth: '50%' }}>
        <Container style={{ maxWidth: '400px' }}>
          <div className="mb-4">
            <h3 className="fw-bold mb-2">Welcome back</h3>
            <p className="text-muted">Sign in to your MLOps workspace</p>
          </div>

          {error && <Alert variant="danger" className="py-2">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="fw-medium">Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-medium">Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Button 
              type="submit"
              className="w-100 py-3 fw-bold fs-6"
               style={{
background: 'linear-gradient(135deg, #0f172a 0%, #1393A7  100%)',
    borderColor: '#1393A7',
  }}
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
            </Button>
          </Form>
        </Container>
      </div>
    </div>
  );
}

export default Login;