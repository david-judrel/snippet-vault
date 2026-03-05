import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import SnippetCard from '../components/SnippetCard';

const LANGUAGES = [
  'javascript', 'typescript', 'python', 'java', 'csharp', 'cpp',
  'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'sql', 'html', 'css', 'json'
];

const Explore = () => {
  const { t } = useTranslation();
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchSnippets();
  }, [language, page]);

  const fetchSnippets = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', 12);
      if (language) params.append('language', language);

      const res = await axios.get(`/api/snippets?${params}`);
      setSnippets(res.data.snippets);
      setTotalPages(res.data.pagination.pages);
    } catch (error) {
      console.error('Error fetching snippets:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <section className="page-header">
        <h1 className="page-title">{t('nav.explore')}</h1>
        <p className="page-subtitle">Browse all code snippets</p>
      </section>

      <div className="filters-bar">
        <select 
          className="filter-select" 
          value={language} 
          onChange={(e) => { setLanguage(e.target.value); setPage(1); }}
        >
          <option value="">{t('search.all')}</option>
          {LANGUAGES.map(lang => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
        </div>
      ) : snippets.length > 0 ? (
        <>
          <div className="snippets-grid">
            {snippets.map((snippet, idx) => (
              <div key={snippet._id} className={`stagger-${(idx % 6) + 1}`}>
                <SnippetCard snippet={snippet} />
              </div>
            ))}
          </div>
          
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', padding: '20px 0' }}>
              <button 
                className="btn btn-secondary"
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
              >
                Previous
              </button>
              <span style={{ padding: '10px 20px', color: 'var(--text-secondary)' }}>
                {page} / {totalPages}
              </span>
              <button 
                className="btn btn-secondary"
                disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3 className="empty-state-title">{t('search.noResults')}</h3>
        </div>
      )}
    </div>
  );
};

export default Explore;
