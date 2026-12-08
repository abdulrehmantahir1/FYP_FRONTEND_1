import React, { useState } from 'react';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaUpload, FaMicrochip } from 'react-icons/fa';
import { useSearch } from '../context/SearchContext';
const NewSearch = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [constraints, setConstraints] = useState({
    maxParams: 5,
    maxMemory: 4,
    targetAccuracy: 90,
  });
  const { addSearch } = useSearch();

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please upload a dataset first.');
      return;
    }
    
    // Auto-detect type based on filename (Mocking the Data Router)
    const isImage = file.name.endsWith('.zip') || file.name.endsWith('.jpg');
    const detectedType = isImage ? 'CNN' : 'MLP';
    const datasetName = file.name.split('.')[0];

    // Add to global search history
    addSearch({
      dataset: datasetName,
      type: detectedType,
      accuracy: '--',
      params: '--'
    });

    navigate('/progress');
  };

  return (
    <Container className="mt-4">
            <div className="mb-4 pb-3 border-bottom">
        <h2 className="fw-bold mb-1">Configure New Search</h2>
        <p className="text-muted mb-0">Define your dataset and hardware constraints for the NAS engine.</p>
      </div>
      <Row>
        <Col md={8}>
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <Card.Title>1. Upload Dataset</Card.Title>
              <Form.Group className="mb-3">
                <Form.Label>Image (ZIP) or Tabular (CSV)</Form.Label>
                <Form.Control
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                />
                <Form.Text className="text-muted">
                  The Dynamic Data Router will auto-classify this to CNN or MLP.
                </Form.Text>
              </Form.Group>
            </Card.Body>
          </Card>

          <Card className="shadow-sm">
            <Card.Body>
                            <Card.Title>
                <FaMicrochip className="me-2" />
                2. Hardware Constraints (Edge Device)
              </Card.Title>

              <Form.Group className="mb-3">
                <Form.Label>Max Flash Memory (Model Weights): {constraints.maxFlash} KB</Form.Label>
                <Form.Range
                  min="50"
                  max="1024"
                  step="50"
                  value={constraints.maxFlash}
                  onChange={(e) =>
                    setConstraints({ ...constraints, maxFlash: e.target.value })
                  }
                />
                <Form.Text className="text-muted">
                  Determines the maximum parameter count the model can have.
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Max SRAM (Runtime Activations): {constraints.maxSram} KB</Form.Label>
                <Form.Range
                  min="16"
                  max="512"
                  step="16"
                  value={constraints.maxSram}
                  onChange={(e) =>
                    setConstraints({ ...constraints, maxSram: e.target.value })
                  }
                />
                <Form.Text className="text-muted">
                  Constrains the peak memory used during a single inference pass.
                </Form.Text>
              </Form.Group>

              

      
            </Card.Body>
          </Card>

          <Button variant="primary" size="lg" className="mt-4 w-100" onClick={handleSubmit}>
            <FaUpload className="me-2" />
            Start Neuroarch Optimization
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default NewSearch;