import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import SnippetCard from '../components/SnippetCard';

const LANGUAGES = [
  'javascript', 'typescript', 'python', 'java', 'csharp', 'cpp',
  'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'sql', 'html', 'css', 'json'
];

const Search = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const query = searchParams.get('q') || '';
  const language = searchParams.get('language') || '';

  useEffect(() => {
    if (query) {
      fetchResults();
    }
  }, [query, language]);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query) params.append('q', query);
      if (language) params.append('language', language);
      
      const res = await axios.get(`/api/search?${params}`);
      setSnippets(res.data.snippets);
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    if (lang) {
      setSearchParams({ q: query, language: lang });
    } else {
      setSearchParams({ q: query });
    }
  };

  return (
    <div className="container">
      <section className="page-header">
        <h1 className="page-title">{t('search.title')}</h1>
        <p className="page-subtitle">
          {query ? `Results for "${query}"` : 'Enter a search term'}
        </p>
      </section>

      <div className="filters-bar">
        <select 
          className="filter-select" 
          value={language} 
          onChange={handleLanguageChange}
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
        <div className="snippets-grid">
          {snippets.map((snippet, idx) => (
            <div key={snippet._id} className={`stagger-${(idx % 6) + 1}`}>
              <SnippetCard snippet={snippet} />
            </div>
          ))}
        </div>
      ) : query ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3 className="empty-state-title">{t('search.noResults')}</h3>
        </div>
      ) : null}
    </div>
  );
};

export default Search;
