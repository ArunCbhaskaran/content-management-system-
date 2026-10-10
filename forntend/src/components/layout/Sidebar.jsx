import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, FileText, Users, LogOut } from 'lucide-react';

export const Sidebar = () => {
  const { user, logout, isAdmin, isEditor } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div>
        <h2>CMS</h2>
        <p style={{ fontSize: '0.85rem' }}>v1.0</p>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} /> Dashboard
        </NavLink>
        
        <NavLink to="/posts" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <FileText size={20} /> Posts
        </NavLink>

        {isAdmin && (
          <NavLink to="/users" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Users size={20} /> Users
          </NavLink>
        )}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <div style={{ padding: 'var(--spacing-md)', background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-sm)' }}>
          <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user?.name}</p>
          <p style={{ fontSize: '0.8rem' }}>{user?.role}</p>
        </div>
        <button onClick={handleLogout} className="btn btn-outline" style={{ width: '100%', justifyContent: 'flex-start', gap: '8px' }}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
};
