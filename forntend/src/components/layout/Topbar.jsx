import { useLocation } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';

export const Topbar = () => {
  const location = useLocation();
  
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard Overview';
    if (path.startsWith('/posts')) return 'Content Management';
    if (path.startsWith('/users')) return 'User Management';
    return 'CMS';
  };

  return (
    <div className="topbar">
      <h2>{getPageTitle()}</h2>
      <div className="flex items-center gap-md">
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="form-input" 
            style={{ paddingLeft: '35px', borderRadius: 'var(--radius-xl)' }}
          />
        </div>
        <button className="btn btn-outline" style={{ padding: '8px', borderRadius: '50%' }}>
          <Bell size={20} />
        </button>
      </div>
    </div>
  );
};
