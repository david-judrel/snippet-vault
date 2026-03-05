import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Editor from '@monaco-editor/react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const LANGUAGES = [
  'javascript', 'typescript', 'python', 'java', 'csharp', 'cpp',
  'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'sql', 'html', 'css', 'json', 'yaml', 'bash', 'markdown'
];

const CreateSnippet = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    code: '',
    language: 'javascript',
    tags: '',
    isPublic: true
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (isEdit) {
      const fetchSnippet = async () => {
        try {
          const res = await axios.get(`/api/snippets/${id}`);
          if (res.data.author._id !== user._id) {
            navigate('/');
            return;
          }
          setFormData({
            title: res.data.title,
            description: res.data.description || '',
            code: res.data.code,
            language: res.data.language,
            tags: res.data.tags?.join(', ') || '',
            isPublic: res.data.isPublic
          });
        } catch (error) {
          navigate('/');
        } finally {
          setFetching(false);
        }
      };
      fetchSnippet();
    }
  }, [id, isEdit, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
      };

      if (isEdit) {
        await axios.put(`/api/snippets/${id}`, payload);
      } else {
        await axios.post('/api/snippets', payload);
      }
      
      navigate('/');
    } catch (error) {
      console.error('Error saving snippet:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditorChange = (value) => {
    setFormData({ ...formData, code: value });
  };

  if (fetching) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="editor-page">
      <div className="container">
        <form onSubmit={handleSubmit}>
          <div className="editor-container">
            <div className="editor-main">
              <div className="editor-wrapper">
                <Editor
                  height="100%"
                  language={formData.language}
                  value={formData.code}
                  onChange={handleEditorChange}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', monospace",
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    padding: { top: 16 }
                  }}
                />
              </div>
            </div>

            <div className="editor-sidebar">
              <div className="sidebar-card">
                <h3 className="sidebar-title">{isEdit ? t('snippet.update') : t('snippet.create')}</h3>
                
                <div className="form-group">
                  <label className="form-label">{t('snippet.title')}</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t('snippet.description')}</label>
                  <textarea
                    className="form-input"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">{t('snippet.language')}</label>
                  <select
                    className="language-select"
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  >
                    {LANGUAGES.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t('snippet.tags')}</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder={t('snippet.tagsHint')}
                  />
                </div>

                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={formData.isPublic}
                      onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                    />
                    {formData.isPublic ? t('snippet.public') : t('snippet.private')}
                  </label>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                  {loading ? t('common.loading') : (isEdit ? t('snippet.update') : t('snippet.create'))}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSnippet;
