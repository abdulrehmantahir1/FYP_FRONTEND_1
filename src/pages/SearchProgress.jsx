import React, { useState, useEffect } from 'react';
import { Container, Card, ProgressBar, Row, Col, Badge, Button, ButtonGroup } from 'react-bootstrap';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { FaPause, FaPlay } from 'react-icons/fa';
import { useSearch } from '../context/SearchContext';

const SearchProgress = () => {
  const navigate = useNavigate();
  const { completeSearch } = useSearch();
  const [isPaused, setIsPaused] = useState(false);
  const [lambda, setLambda] = useState(0.01);
  const [data, setData] = useState([]);
  const [epoch, setEpoch] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isPaused || isFinished) return;

    const interval = setInterval(() => {
      setEpoch((e) => {
        if (e >= 100) {
          clearInterval(interval);
          return 100;
        }
        const newEpoch = e + 1;
        const accuracy = Math.min(93.2, 40 + newEpoch * 0.5 + Math.random() * 5);
        const params = 5 - newEpoch * 0.03;

        setData((d) => [
          ...d,
          {
            epoch: newEpoch,
            accuracy: parseFloat(accuracy.toFixed(1)),
            params: parseFloat(params.toFixed(2)),
          },
        ]);
        setLambda(parseFloat((0.01 + Math.random() * 0.05).toFixed(3)));
        return newEpoch;
      });
    }, 300); // Sped up slightly for the demo

    return () => clearInterval(interval);
  }, [isPaused, isFinished]);

  // Handle completion
  useEffect(() => {
    if (epoch >= 100 && !isFinished) {
      setIsFinished(true);
      // Update the most recent search in context
      // In a real app, you'd pass the specific search ID here
      completeSearch(Date.now(), { accuracy: '93.2%', params: '2.1M' }); 
      
      const timer = setTimeout(() => navigate('/results'), 2000);
      return () => clearTimeout(timer);
    }
  }, [epoch, isFinished, navigate, completeSearch]);

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Live Search Progress</h2>
        <div>
          <ButtonGroup>
            <Button variant={isPaused ? 'success' : 'warning'} onClick={() => setIsPaused(!isPaused)} disabled={isFinished}>
              {isPaused ? <><FaPlay className="me-2"/>Resume</> : <><FaPause className="me-2"/>Pause</>}
            </Button>
          </ButtonGroup>
          {isFinished && <Badge bg="success" className="ms-3 fs-6">Search Complete ✅</Badge>}
        </div>
      </div>

      <ProgressBar
        animated={!isPaused && !isFinished}
        now={(epoch / 100) * 100}
        label={`Epoch ${epoch}/100`}
        variant={isFinished ? 'success' : isPaused ? 'warning' : undefined}
        className="mb-4"
      />

      <Row>
        <Col md={8}>
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <Card.Title>Accuracy vs Parameters</Card.Title>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <XAxis dataKey="epoch" />
                  <YAxis yAxisId="left" domain={[0, 100]} />
                  <YAxis yAxisId="right" orientation="right" domain={[0, 6]} />
                  <Tooltip />
                  <Line yAxisId="left" type="monotone" dataKey="accuracy" stroke="#0d6efd" dot={false} name="Accuracy (%)" />
                  <Line yAxisId="right" type="monotone" dataKey="params" stroke="#dc3545" dot={false} name="Params (M)" />
                </LineChart>
              </ResponsiveContainer>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>PPO Meta-Controller</Card.Title>
              <hr />
              <p>
                <strong>Status:</strong>{' '}
                <Badge bg={isFinished ? 'success' : isPaused ? 'warning' : 'primary'}>
                  {isFinished ? 'Converged' : isPaused ? 'Paused' : 'Running'}
                </Badge>
              </p>
              <p><strong>Current λ (Lambda):</strong> {lambda}</p>
              <p className="text-muted small">
                The Stackelberg leader adjusts the Lagrangian penalty to balance
                accuracy vs complexity.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SearchProgress;