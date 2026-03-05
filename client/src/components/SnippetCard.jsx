import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const SnippetCard = ({ snippet, onUpdate }) => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const handleLike = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      const res = await axios.post(`/api/snippets/${snippet._id}/like`);
      onUpdate?.({
        ...snippet,
        likesCount: res.data.likesCount,
        liked: res.data.liked
      });
    } catch (error) {
      console.error('Error liking snippet:', error);
    }
  };

  const isLiked = user && snippet.likes?.includes(user._id);
  const truncatedCode = snippet.code.slice(0, 300);

  return (
    <Link to={`/snippet/${snippet._id}`} className="snippet-card fade-in">
      <div className="snippet-header">
        <div>
          <h3 className="snippet-title">{snippet.title}</h3>
          <p className="snippet-author">
            {t('snippet.by')} <Link to={`/user/${snippet.author?.username}`}>{snippet.author?.username}</Link>
          </p>
        </div>
        <span className="language-badge">{snippet.language}</span>
      </div>
      
      <div className="snippet-preview">
        <code>{truncatedCode}{snippet.code.length > 300 ? '...' : ''}</code>
      </div>
      
      <div className="snippet-footer">
        <div className="snippet-tags">
          {snippet.tags?.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="tag">#{tag}</span>
          ))}
        </div>
        <div className="snippet-stats">
          <button 
            className={`like-btn ${isLiked ? 'liked' : ''}`}
            onClick={handleLike}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            {snippet.likesCount || 0}
          </button>
          <span className="stat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            {snippet.commentsCount || 0}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default SnippetCard;
