import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import SnippetCard from '../components/SnippetCard';

const Profile = () => {
  const { t } = useTranslation();
  const { username } = useParams();
  const [snippets, setSnippets] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`/api/snippets/user/${username}`);
        setSnippets(res.data);
        if (res.data.length > 0) {
          setProfile(res.data[0].author);
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username]);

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
    <div className="container">
      {profile && (
        <div className="profile-header fade-in">
          <div className="profile-info">
            <div className="profile-avatar">
              {profile.username?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-details">
              <h1>{profile.username}</h1>
              {profile.bio && <p className="profile-bio">{profile.bio}</p>}
              <div className="profile-stats">
                <div className="profile-stat">
                  <div className="profile-stat-value">{snippets.length}</div>
                  <div className="profile-stat-label">{t('profile.snippets')}</div>
                </div>
                <div className="profile-stat">
                  <div className="profile-stat-value">{profile.likesReceived || 0}</div>
                  <div className="profile-stat-label">{t('profile.likes')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '20px' }}>
          {t('profile.snippets')}
        </h2>
        {snippets.length > 0 ? (
          <div className="snippets-grid">
            {snippets.map((snippet, idx) => (
              <div key={snippet._id} className={`stagger-${(idx % 6) + 1}`}>
                <SnippetCard snippet={snippet} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <h3 className="empty-state-title">{t('snippet.noSnippets')}</h3>
          </div>
        )}
      </section>
    </div>
  );
};

export default Profile;
