import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { ArrowLeft } from 'lucide-react';

export const PublicPostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.getPublicPost(id);
        if (res.data) {
          setPost(res.data);
        } else {
          setError("Article not found.");
        }
      } catch (err) {
        setError("Error loading article.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Loading article...</h2>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--danger)' }}>{error || "Article not found"}</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '20px', textDecoration: 'none' }}>Back to Home</Link>
      </div>
    );
  }

  return (
    <article style={{ maxWidth: '800px', margin: '0 auto', padding: 'var(--spacing-xl) var(--spacing-md)' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: 'var(--spacing-xl)' }}>
        <ArrowLeft size={18} /> Back to articles
      </Link>
      
      <header style={{ marginBottom: 'var(--spacing-xl)', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)' }}>
          {post.title}
        </h1>
        <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', gap: '16px', alignItems: 'center' }}>
          <span>Published on {new Date(post.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </header>

      <div style={{ 
        width: '100%', 
        height: '400px', 
        backgroundColor: '#e0e0e0', 
        backgroundImage: 'linear-gradient(45deg, #e0e0e0 0%, #f5f5f5 100%)',
        borderRadius: 'var(--radius-lg)',
        marginBottom: 'var(--spacing-xxl)'
      }}></div>

      <div style={{ 
        fontSize: '1.2rem', 
        lineHeight: 1.8, 
        color: 'var(--text-primary)',
        whiteSpace: 'pre-wrap',
        fontFamily: 'var(--font-family)'
      }}>
        {post.content}
      </div>
      
      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: 'var(--spacing-xxl) 0' }} />
      
      <div style={{ textAlign: 'center' }}>
        <Link to="/" className="btn btn-outline" style={{ textDecoration: 'none', fontSize: '1.1rem', padding: '12px 24px' }}>
          Read more articles
        </Link>
      </div>
    </article>
  );
};
