import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteNoticeApi, fetchNoticesApi } from '../api/noticeApi';
import FilterBar from '../components/FilterBar';
import NoticeCard from '../components/NoticeCard';

export default function DashboardPage() {
  const [notices, setNotices] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: '',
    sort: 'asc',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const loadNotices = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchNoticesApi(filters);
      setNotices(data.notices);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(loadNotices, 200);
    return () => clearTimeout(timer);
  }, [loadNotices]);

  async function handleDelete(id) {
    const confirmed = window.confirm('Are you sure you want to delete this notice?');
    if (!confirmed) return;

    setDeletingId(id);
    setError('');
    try {
      await deleteNoticeApi(id);
      setNotices((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="container page-content">
      <div className="page-header">
        <div>
          <h1>My Deadlines</h1>
          <p className="subtitle">
            Notices due within 7 days are highlighted in amber; expired ones in red.
          </p>
        </div>
        <Link to="/notices/new" className="btn btn-primary">
          + Add Notice
        </Link>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      {error && (
        <div className="alert alert-error">
          {error}{' '}
          <button type="button" className="btn-link" onClick={loadNotices}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="page-status">Loading notices...</div>
      ) : notices.length === 0 ? (
        <div className="empty-state">
          <h3>No notices found</h3>
          <p>
            {filters.search || filters.category || filters.status
              ? 'Try clearing your search or filters.'
              : 'Add your first exam or job notice to start tracking deadlines.'}
          </p>
          <Link to="/notices/new" className="btn btn-primary">
            + Add Notice
          </Link>
        </div>
      ) : (
        <section className="notice-grid" aria-label="Saved notices">
          {notices.map((notice) => (
            <NoticeCard
              key={notice._id}
              notice={notice}
              onDelete={handleDelete}
              deleting={deletingId === notice._id}
            />
          ))}
        </section>
      )}
    </main>
  );
}
