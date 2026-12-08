import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const globalStyle = document.createElement('style');
globalStyle.textContent = `
  :root {
    --primary-color: #4f46e5;
    --bg-color: #f8fafc;
    --sidebar-bg: #0f172a;
    --text-dark: #1e293b;
  }
  body { 
    font-family: 'Plus Jakarta Sans', sans-serif; 
    background-color: var(--bg-color);
    color: var(--text-dark);
  }
  .card { 
    border: 1px solid rgba(0,0,0,0.05);
    border-radius: 12px;
    transition: all 0.2s ease;
  }
  .card:hover { 
    box-shadow: 0 10px 25px rgba(0,0,0,0.05) !important;
    transform: translateY(-2px);
  }
  .btn-primary {
    background-color: var(--primary-color);
    border-color: var(--primary-color);
    border-radius: 8px;
    font-weight: 500;
  }
  .btn-primary:hover {
    background-color: #4338ca;
    border-color: #4338ca;
  }
  /* Form Inputs */
  .form-control, .form-select {
    border-radius: 8px;
    border: 1px solid #e2e8f0;
    padding: 0.6rem 1rem;
  }
  .form-control:focus {
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.2);
    border-color: var(--primary-color);
  }
      .pillar-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px -10px rgba(0,0,0,0.08) !important;
    border-color: #e2e8f0 !important;
  }
`;
document.head.appendChild(globalStyle);document.head.appendChild(globalStyle);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);