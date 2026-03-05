import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import SnippetCard from '../components/SnippetCard';

const Home = () => {
  const { t } = useTranslation();
  const [trending, setTrending] = useState([]);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendingRes, recentRes] = await Promise.all([
          axios.get('/api/snippets/trending'),
          axios.get('/api/snippets')
        ]);
        setTrending(trendingRes.data);
        setRecent(recentRes.data.snippets);
      } catch (error) {
        console.error('Error fetching snippets:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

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
      <section className="page-header">
        <h1 className="page-title">SnippetVault</h1>
        <p className="page-subtitle">Discover, share, and collaborate on code snippets</p>
      </section>

      {trending.length > 0 && (
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '20px' }}>
            🔥 Trending
          </h2>
          <div className="snippets-grid">
            {trending.slice(0, 6).map((snippet, idx) => (
              <div key={snippet._id} className={`stagger-${idx + 1}`}>
                <SnippetCard snippet={snippet} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '20px' }}>
          🕐 Recent
        </h2>
        {recent.length > 0 ? (
          <div className="snippets-grid">
            {recent.map((snippet, idx) => (
              <div key={snippet._id} className={`stagger-${idx + 1}`}>
                <SnippetCard snippet={snippet} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📝</div>
            <h3 className="empty-state-title">{t('snippet.noSnippets')}</h3>
            <p>Be the first to share a code snippet!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
