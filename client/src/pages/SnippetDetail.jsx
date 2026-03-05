import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Editor from '@monaco-editor/react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const SnippetDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [snippet, setSnippet] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [snippetRes, commentsRes] = await Promise.all([
        axios.get(`/api/snippets/${id}`),
        axios.get(`/api/snippets/${id}/comments`)
      ]);
      setSnippet(snippetRes.data);
      setComments(commentsRes.data);
    } catch (error) {
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) return;
    try {
      const res = await axios.post(`/api/snippets/${id}/like`);
      setSnippet({ ...snippet, likesCount: res.data.likesCount });
    } catch (error) {
      console.error('Error liking snippet:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;
    
    try {
      const res = await axios.post(`/api/snippets/${id}/comments`, { content: newComment });
      setComments([res.data, ...comments]);
      setSnippet({ ...snippet, commentsCount: snippet.commentsCount + 1 });
      setNewComment('');
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this snippet?')) return;
    try {
      await axios.delete(`/api/snippets/${id}`);
      navigate('/');
    } catch (error) {
      console.error('Error deleting snippet:', error);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isOwner = user && snippet?.author?._id === user._id;
  const isLiked = user && snippet?.likes?.includes(user._id);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="snippet-detail">
      <div className="container">
        <div className="snippet-detail-header fade-in">
          <h1 className="snippet-detail-title">{snippet.title}</h1>
          <div className="snippet-detail-meta">
            <div className="snippet-detail-author">
              <div className="author-avatar">
                {snippet.author?.username?.charAt(0).toUpperCase()}
              </div>
              <Link to={`/user/${snippet.author?.username}`}>{snippet.author?.username}</Link>
            </div>
            <span className="language-badge">{snippet.language}</span>
            {isOwner && (
              <div style={{ display: 'flex', gap: '8px' }}>
                <Link to={`/edit/${id}`} className="btn btn-secondary btn-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  {t('snippet.edit')}
                </Link>
                <button onClick={handleDelete} className="btn btn-ghost" style={{ color: 'var(--error)' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                  {t('snippet.delete')}
                </button>
              </div>
            )}
          </div>
        </div>

        {snippet.description && (
          <p className="snippet-detail-description">{snippet.description}</p>
        )}

        <div className="code-container fade-in">
          <div className="code-header">
            <span className="code-language">{snippet.language}</span>
            <button className="copy-btn" onClick={copyCode}>
              {copied ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  {t('snippet.copied')}
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                  </svg>
                  {t('snippet.copy')}
                </>
              )}
            </button>
          </div>
          <div className="code-editor-wrapper">
            <Editor
              height="100%"
              language={snippet.language}
              value={snippet.code}
              theme="vs-dark"
              options={{
                readOnly: true,
                fontSize: 14,
                fontFamily: "'JetBrains Mono', monospace",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 16 }
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          <button 
            className={`like-btn ${isLiked ? 'liked' : ''}`}
            onClick={handleLike}
            disabled={!user}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {snippet.likesCount} {t('snippet.likes')}
          </button>
          <span className="stat">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            {snippet.commentsCount} {t('snippet.comments')}
          </span>
        </div>

        {snippet.tags?.length > 0 && (
          <div className="snippet-tags" style={{ marginBottom: '32px' }}>
            {snippet.tags.map((tag, idx) => (
              <span key={idx} className="tag">#{tag}</span>
            ))}
          </div>
        )}

        <div className="comments-section fade-in">
          <h2 className="comments-title">{t('snippet.comments')} ({comments.length})</h2>
          
          {user ? (
            <form className="comment-form" onSubmit={handleComment}>
              <div className="user-avatar" style={{ flexShrink: 0 }}>
                {user.username.charAt(0).toUpperCase()}
              </div>
              <textarea
                className="comment-input"
                placeholder={t('comment.add')}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={2}
              />
              <button type="submit" className="btn btn-primary">
                {t('comment.submit')}
              </button>
            </form>
          ) : (
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              <Link to="/login" style={{ color: 'var(--primary)' }}>Login</Link> to comment
            </p>
          )}

          <div className="comments-list">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div key={comment._id} className="comment">
                  <div className="comment-avatar">
                    {comment.author?.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="comment-content">
                    <div className="comment-header">
                      <span className="comment-author">{comment.author?.username}</span>
                      <span className="comment-time">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="comment-text">{comment.content}</p>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>{t('comment.noComments')}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnippetDetail;
