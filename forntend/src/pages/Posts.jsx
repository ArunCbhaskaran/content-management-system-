import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isEditor, isAdmin } = useAuth();
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPost, setCurrentPost] = useState(null);
  const [formData, setFormData] = useState({ title: '', content: '', status: 'Draft' });

  const fetchPosts = async () => {
    setLoading(true);
    try {
      // Backend /getallpost only returns published posts.
      // If user is editor/admin, we might want to use /mypost or just show published.
      // For now, let's fetch all published posts. 
      // If editor/admin, also fetch their posts if possible (backend /mypost returns own posts).
      // Let's just fetch all published posts to keep it simple, as backend admin get all posts route doesn't exist.
      let allPosts = [];
      const res = await api.getAllPosts();
      if (res.alldata) allPosts = [...res.alldata];
      
      if (isEditor || isAdmin) {
        try {
          const myPostsRes = await api.getMyPosts();
          if (myPostsRes.data) {
             // Merge without duplicates
             const existingIds = new Set(allPosts.map(p => p._id));
             myPostsRes.data.forEach(p => {
               if (!existingIds.has(p._id)) {
                 allPosts.push(p);
               }
             });
          }
        } catch (e) {
          console.warn("Failed to fetch my posts", e);
        }
      }
      setPosts(allPosts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleOpenModal = (post = null) => {
    if (post) {
      setCurrentPost(post);
      setFormData({ title: post.title, content: post.content, status: post.status });
    } else {
      setCurrentPost(null);
      setFormData({ title: '', content: '', status: 'Draft' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentPost(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentPost) {
        await api.updatePost(currentPost._id, formData);
      } else {
        await api.createPost(formData);
      }
      handleCloseModal();
      fetchPosts();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.deletePost(id);
        fetchPosts();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const canEdit = isEditor || isAdmin;
  const canDelete = isAdmin;

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div>
          <h2 style={{ margin: 0 }}>Content Management</h2>
          <p style={{ fontSize: '0.9rem' }}>Create, edit, and manage your posts.</p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <Plus size={18} style={{ marginRight: '8px' }} /> New Post
          </button>
        )}
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '24px', textAlign: 'center' }}>Loading posts...</div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No posts found.</td>
                  </tr>
                ) : (
                  posts.map(post => (
                    <tr key={post._id}>
                      <td style={{ fontWeight: 500 }}>{post.title}</td>
                      <td>
                        <span className={`badge badge-${post.status.toLowerCase()}`}>
                          {post.status}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        {new Date(post.createdAt || Date.now()).toLocaleDateString()}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="flex justify-center items-center gap-sm" style={{ justifyContent: 'flex-end' }}>
                          {canEdit && (
                            <button className="btn btn-outline" style={{ padding: '6px' }} onClick={() => handleOpenModal(post)}>
                              <Edit2 size={16} />
                            </button>
                          )}
                          {canDelete && (
                            <button className="btn btn-outline" style={{ padding: '6px', color: 'var(--danger)', borderColor: '#fee2e2' }} onClick={() => handleDelete(post._id)}>
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '600px', margin: '20px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2 style={{ marginBottom: '24px' }}>{currentPost ? 'Edit Post' : 'Create New Post'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select 
                  className="form-select"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Content</label>
                <textarea
                  className="form-textarea"
                  rows="8"
                  value={formData.content}
                  onChange={e => setFormData({...formData, content: e.target.value})}
                  required
                ></textarea>
              </div>
              <div className="flex justify-between" style={{ marginTop: '24px' }}>
                <button type="button" className="btn btn-outline" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{currentPost ? 'Save Changes' : 'Publish Post'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
