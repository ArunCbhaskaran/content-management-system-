import { Outlet, Link } from 'react-router-dom';

export const PublicLayout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      {/* HEADER */}
      <header style={{
        borderBottom: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-secondary)',
        padding: 'var(--spacing-md) var(--spacing-xl)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.02em' }}>
          CMS<span style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>PUBLICATION</span>
        </Link>
        <nav style={{ display: 'flex', gap: 'var(--spacing-lg)' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 500 }}>Home</Link>
          <Link to="/login" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontWeight: 500 }}>Admin Login</Link>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, backgroundColor: 'var(--bg-primary)' }}>
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer style={{
        backgroundColor: 'var(--bg-dark)',
        color: 'var(--text-light)',
        padding: 'var(--spacing-xl)',
        textAlign: 'center'
      }}>
        <div className="container">
          <p style={{ margin: 0, opacity: 0.7 }}>&copy; {new Date().getFullYear()} CMS Publication. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
