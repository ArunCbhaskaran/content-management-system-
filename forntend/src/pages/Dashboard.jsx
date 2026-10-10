import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { FileText, Users, Activity } from 'lucide-react';

export const Dashboard = () => {
  const [stats, setStats] = useState({ users: 0, posts: 0, published: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // We will fetch posts to calculate stats since backend dashboard API is incomplete/buggy
        const postsRes = await api.getAllPosts();
        
        setStats({
          posts: postsRes.alldata?.length || 0,
          published: postsRes.alldata?.filter(p => p.status === 'Published').length || 0,
          users: 0 // Users require admin access to count, leaving it 0 for non-admins for now
        });
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div style={{ padding: '20px' }}>Loading overview...</div>;

  return (
    <div>
      <div className="card-dark" style={{ marginBottom: 'var(--spacing-xl)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Welcome back</h2>
          <p style={{ maxWidth: '600px', opacity: 0.8 }}>
            Manage your content, users, and site settings all from one unified dashboard.
          </p>
        </div>
        <div style={{
          position: 'absolute',
          right: '-50px',
          top: '-50px',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
        }}></div>
      </div>

      <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Overview</h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: '#f2f2f2', padding: '16px', borderRadius: '50%' }}>
            <FileText size={24} color="var(--text-primary)" />
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Total Posts</p>
            <h2 style={{ fontSize: '2rem', margin: 0 }}>{stats.posts}</h2>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: '#f2f2f2', padding: '16px', borderRadius: '50%' }}>
            <Activity size={24} color="var(--text-primary)" />
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Published</p>
            <h2 style={{ fontSize: '2rem', margin: 0 }}>{stats.published}</h2>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: '#f2f2f2', padding: '16px', borderRadius: '50%' }}>
            <Users size={24} color="var(--text-primary)" />
          </div>
          <div>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase' }}>Active Users</p>
            <h2 style={{ fontSize: '2rem', margin: 0 }}>--</h2>
          </div>
        </div>
      </div>

      <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Recent Activity</h3>
      <div className="card" style={{ minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
        <p>No recent activity to display.</p>
      </div>
    </div>
  );
};
