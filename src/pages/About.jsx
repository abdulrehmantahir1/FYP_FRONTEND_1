import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';
import { FaBrain, FaGamepad, FaMicrochip, FaProjectDiagram, FaChartLine, FaDocker, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const About = () => {
      const pillars = [
    {
      icon: <FaProjectDiagram size={28} />,
      title: '1. DARTS Relaxation',
      desc: 'Differentiable Architecture Search prunes redundant parameters via gradient descent — turning a discrete search into a smooth, optimizable problem.',
    },
    {
      icon: <FaGamepad size={28} />,
      title: '2. Stackelberg Game',
      desc: 'A hierarchical game structure where the PPO meta-controller (leader) sets the Lagrangian penalty λ, and the architecture search (follower) responds.',
    },
    {
      icon: <FaMicrochip size={28} />,
      title: '3. PPO Meta-Controller',
      desc: 'Proximal Policy Optimization dynamically balances accuracy against hardware complexity — no manual tuning, no wasted engineering time.',
    },
  ];

  const features = [
    { icon: <FaChartLine />, text: 'Real-time accuracy vs complexity tracking' },
    { icon: <FaDocker />, text: 'Docker-isolated, reproducible environments' },
    { icon: <FaBrain />, text: 'Auto-detects CNN vs MLP super-networks' },
    { icon: <FaMicrochip />, text: 'Hardware-aware pruning for edge devices' },
  ];

  return (
    <Container className="mt-4 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
      
      {/* HERO SECTION */}
      <div 
        className="text-center py-5 mb-5 rounded-4 shadow-lg text-white position-relative overflow-hidden"
        style={{ 
          background: 'linear-gradient(135deg, #0f172a 0%, #1393A7  100%)'
        }}
      >
        {/* Subtle background glow */}
        
        <div className="position-relative z-1 px-3">
          <Badge bg="light" text="dark" className="mb-3 px-3 py-2 rounded-pill fw-semibold shadow-sm">
            NUCES FYP • Edge AI Platform
          </Badge>
          <h1 className="display-5 fw-bold mb-3 tracking-tight">Neuroarch Optimization</h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: '650px', opacity: 0.85, fontSize: '1.1rem' }}>
            A unified platform that automates Neural Architecture Search for CNN and MLP super-networks — combining differentiable search, reinforcement learning, and hardware-aware pruning.
          </p>
        </div>
      </div>

      {/* PROBLEM VS SOLUTION */}
      <Row className="mb-5 g-4">
        <Col md={6}>
          <Card className="shadow-sm h-100 border-0" style={{ borderTop: '4px solid #e11d48', borderRadius: '12px' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <FaTimesCircle className="text-danger me-2 fs-4" />
                <Card.Title className="fw-bold mb-0">The Problem</Card.Title>
              </div>
              <Card.Text className="text-muted" style={{ lineHeight: '1.6' }}>
                Manual, trial-and-error tuning dominates NAS workflows — wasting engineering time with no guarantee of optimal accuracy-vs-efficiency balance. Teams lack a repeatable path to minimize model size for edge deployment.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="shadow-sm h-100 border-0" style={{ borderTop: '4px solid #059669', borderRadius: '12px' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-3">
                <FaCheckCircle className="text-success me-2 fs-4" />
                <Card.Title className="fw-bold mb-0">Our Solution</Card.Title>
              </div>
              <Card.Text className="text-muted" style={{ lineHeight: '1.6' }}>
                An automated pipeline that unifies dynamic data routing, differentiable architecture search, and RL-based complexity control — with a mathematically stable framework that bridges accuracy and strict hardware constraints.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* THREE PILLARS */}
      <div className="text-center mb-4 mt-5">
        <h2 className="fw-bold">The Three Pillars</h2>
        <p className="text-muted">How the pipeline achieves edge-optimized architectures.</p>
      </div>
                 <Row className="mb-5 g-4">
        {pillars.map((p, i) => (
          <Col md={4} key={i}>
            <Card 
              className="h-100 border-0 shadow-sm text-center" 
              style={{ 
                borderRadius: '12px', 
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb' // Subtle border like the reference
              }}
            >
              <Card.Body className="p-5 d-flex flex-column align-items-center justify-content-start">
                
                {/* Hexagon Icon Container */}
                <div 
                  className="mb-4 d-flex align-items-center justify-content-center"
                  style={{ 
                    width: '80px', 
                    height: '90px', 
                    backgroundColor: '#1e293b', // Dark Navy from reference
                    color: '#ffffff',
                    // CSS Hexagon Shape
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                  }}
                >
                  {p.icon}
                </div>

                {/* Title */}
                <Card.Title 
                  className="fw-bold mb-3" 
                  style={{ fontSize: '1.15rem', color: '#111827' }}
                >
                  {p.title}
                </Card.Title>

                {/* Description */}
                <Card.Text 
                  className="text-muted mb-0" 
                  style={{ fontSize: '0.9rem', lineHeight: '1.6' }}
                >
                  {p.desc}
                </Card.Text>
                
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* KEY FEATURES */}
      <div className="text-center mb-4 mt-5">
        <h2 className="fw-bold">Key Features</h2>
        <p className="text-muted">Enterprise-grade capabilities built for MLOps teams.</p>
      </div>
            <Row className="g-4">
        {features.map((f, i) => (
          <Col md={6} key={i}> {/* Changed from lg={3} to md={6} */}
            <Card 
              className="shadow-sm h-100 border-0 bg-white" 
              style={{ borderRadius: '12px', border: '1px solid #e5e7eb' }}
            >
              <Card.Body className="p-4 d-flex align-items-center gap-4">
                {/* Icon Container */}
                <div 
                  className="d-flex align-items-center justify-content-center rounded-circle text-primary flex-shrink-0"
                  style={{ 
                    width: '56px', 
                    height: '56px', 
                    backgroundColor: '#f0f4ff' // Soft primary background
                  }}
                >
                  <span className="fs-4">{f.icon}</span>
                </div>
                
                {/* Text */}
                <div>
                  <Card.Text className="fw-bold text-dark mb-1" style={{ fontSize: '1.05rem' }}>
                    {f.text}
                  </Card.Text>
                  {/* Optional: Add a small description under each feature if you want */}
                  {/* <small className="text-muted">Built for enterprise MLOps teams.</small> */}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default About;