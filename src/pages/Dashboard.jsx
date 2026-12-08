import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaPlus, FaMicrochip, FaChartLine } from 'react-icons/fa';
import { useSearch } from '../context/SearchContext';

const Dashboard = () => {
  const { searches } = useSearch();

  return (
    <Container className="mt-4">
            <div className="d-flex justify-content-between align-items-end mb-4 pb-3 border-bottom">
        <div>
          <h2 className="fw-bold mb-1">Overview</h2>
          <p className="text-muted mb-0">Monitor your architecture searches and model metrics.</p>
        </div>
        <Button as={Link} to="/new-search" variant="primary" className="px-4 py-2 d-flex align-items-center gap-2">
          <FaPlus /> New Search
        </Button>
      </div>
        

      {searches.length === 0 ? (
        <p className="text-muted">No searches yet. Click "New Search" to begin.</p>
      ) : (
        <Row>
          {searches.map((s) => (
            <Col md={4} key={s.id} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <div className="d-flex justify-content-between">
                    <Card.Title>{s.dataset}</Card.Title>
                    <Badge bg={s.status === 'Completed' ? 'success' : s.status === 'Paused' ? 'warning' : 'primary'}>
                      {s.status}
                    </Badge>
                  </div>
                  <Card.Subtitle className="mb-3 text-muted">
                    <FaMicrochip className="me-1" /> {s.type} Supernet
                  </Card.Subtitle>
                  <div className="d-flex justify-content-between small text-muted mb-3">
                    <span><FaChartLine className="me-1" /> {s.accuracy || '--'}</span>
                    <span>{s.params || '--'} params</span>
                  </div>
                  <small className="text-muted">Date: {s.date}</small>
                </Card.Body>
                <Card.Footer className="bg-white border-0">
                  <Button 
                    as={Link} 
                    to={s.status === 'Completed' ? '/results' : '/progress'} 
                    variant="outline-primary" 
                    size="sm" 
                    className="w-100"
                  >
                    {s.status === 'Completed' ? 'View Results' : 'View Progress'}
                  </Button>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Dashboard;