import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export const PublicHome = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.getPublicPosts();
        if (res.alldata) {
          // Sort by newest first (assuming createdAt exists)
          const sorted = res.alldata.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
          setPosts(sorted);
        }
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h2>Loading stories...</h2>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>No articles published yet.</h2>
        <p>Check back later for amazing content.</p>
      </div>
    );
  }

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'var(--spacing-xl) var(--spacing-md)' }}>
      
      {/* HERO SECTION */}
      <section style={{ marginBottom: 'var(--spacing-xxl)' }}>
        <Link to={`/article/${featuredPost._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="card" style={{ 
            padding: 0, 
            overflow: 'hidden', 
            transition: 'transform 0.2s',
            display: 'flex',
            flexDirection: 'column',
            border: 'none',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <div style={{
              height: '400px',
              backgroundColor: 'var(--bg-dark)',
              backgroundImage: 'linear-gradient(135deg, #1a1a1a 0%, #333333 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.1)',
              fontSize: '8rem',
              fontWeight: 800,
              fontFamily: 'serif'
            }}>
              {featuredPost.title.charAt(0).toUpperCase()}
            </div>
            <div style={{ padding: 'var(--spacing-xl)', backgroundColor: 'var(--bg-secondary)' }}>
              <span className="badge badge-published" style={{ marginBottom: 'var(--spacing-md)' }}>Featured</span>
              <h1 style={{ fontSize: '3rem', margin: '0 0 var(--spacing-sm) 0', lineHeight: 1.1 }}>{featuredPost.title}</h1>
              <p style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-md)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {featuredPost.content}
              </p>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {new Date(featuredPost.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* LATEST CONTENT GRID */}
      {remainingPosts.length > 0 && (
        <section>
          <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-lg)', borderBottom: '2px solid var(--primary)', display: 'inline-block', paddingBottom: '8px' }}>
            Latest Articles
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 'var(--spacing-lg)'
          }}>
            {remainingPosts.map(post => (
              <Link to={`/article/${post._id}`} key={post._id} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', border: 'none', padding: 0, overflow: 'hidden' }}>
                  <div style={{
                    height: '200px',
                    backgroundColor: '#e0e0e0',
                    backgroundImage: 'linear-gradient(45deg, #e0e0e0 0%, #f5f5f5 100%)',
                  }}></div>
                  <div style={{ padding: 'var(--spacing-lg)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.4rem', margin: '0 0 var(--spacing-sm) 0', lineHeight: 1.3 }}>{post.title}</h3>
                    <p style={{ fontSize: '1rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: 'var(--spacing-md)' }}>
                      {post.content}
                    </p>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, marginTop: 'auto' }}>
                      {new Date(post.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
