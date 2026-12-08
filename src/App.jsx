import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Nav, Container, NavDropdown } from 'react-bootstrap';
import { FaUserCircle, FaSignOutAlt, FaBrain, FaHome, FaPlusCircle, FaInfoCircle } from 'react-icons/fa';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SearchProvider } from './context/SearchContext';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewSearch from './pages/NewSearch';
import SearchProgress from './pages/SearchProgress';
import Results from './pages/Results';
import About from './pages/About';

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const links = [
    { path: '/', label: 'Dashboard', icon: <FaHome /> },
    { path: '/new-search', label: 'New Search', icon: <FaPlusCircle /> },
    { path: '/about', label: 'About Platform', icon: <FaInfoCircle /> },
  ];

  return (
    <div className="sidebar d-flex flex-column text-white p-3" style={{ width: '260px', minHeight: '100vh', backgroundColor: 'var(--sidebar-bg)', position: 'fixed' }}>
      <div className="d-flex align-items-center mb-5 mt-2 px-2">
      <img
     src="/image.png"
     alt="Neuroarch Logo"
     style={{
     width: '35px',
     height: '35px',
     objectFit: 'contain',
     marginRight: '10px'
  }}
/>        
<h5 className="mb-0 fw-bold tracking-wide">NEUROARCH</h5>
      </div>

      <Nav className="flex-column flex-grow-1 gap-1">
        {links.map((link) => (
          <Nav.Link 
            key={link.path} 
            as={Link} 
            to={link.path}
            className={`d-flex align-items-center px-3 py-2 rounded-3 text-light ${location.pathname === link.path ? 'bg-primary text-white shadow' : 'opacity-75 hover-bg'}`}
            style={{ transition: 'all 0.2s' }}
          >
            <span className="me-3 fs-5">{link.icon}</span>
            <span className="fw-medium">{link.label}</span>
          </Nav.Link>
        ))}
      </Nav>

      <div className="mt-auto border-top border-secondary pt-3">
        <div className="d-flex align-items-center px-2 mb-3">
          <FaUserCircle className="fs-3 me-2 opacity-75" />
          <div className="overflow-hidden">
            <div className="fw-bold text-truncate">{user.name}</div>
            <div className="small opacity-50 text-truncate">{user.email}</div>
          </div>
        </div>
        <button onClick={handleLogout} className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 border-0 bg-transparent text-danger">
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}

function MainLayout({ children }) {
  const { user } = useAuth();
  return (
    <div className="d-flex">
      {user && <Sidebar />}
      <div 
        className="flex-grow-1 d-flex flex-column min-vh-100" 
        style={{ marginLeft: user ? '260px' : '0' }}
      >
        <div className="flex-grow-1 p-4">
          {children}
        </div>
        <Footer />
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/new-search" element={<ProtectedRoute><NewSearch /></ProtectedRoute>} />
      <Route path="/progress" element={<ProtectedRoute><SearchProgress /></ProtectedRoute>} />
      <Route path="/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
      <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <Router>
          <MainLayout>
            <AppRoutes />
          </MainLayout>
        </Router>
      </SearchProvider>
    </AuthProvider>
  );
}

export default App;