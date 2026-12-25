import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  createNoticeApi,
  fetchNoticeByIdApi,
  updateNoticeApi,
} from '../api/noticeApi';
import NoticeForm from '../components/NoticeForm';

export default function NoticeFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(isEditing);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditing) return;

    fetchNoticeByIdApi(id)
      .then((data) => setInitialValues(data.notice))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEditing]);

  async function handleSubmit(payload) {
    setError('');
    setSubmitting(true);
    try {
      if (isEditing) {
        await updateNoticeApi(id, payload);
      } else {
        await createNoticeApi(payload);
      }
      navigate('/');
    } catch (err) {
      setError(err.details?.length ? err.details.join('. ') : err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container form-page-container">
      <div className="page-header">
        <h1>{isEditing ? 'Edit Notice' : 'Add New Notice'}</h1>
        <Link to="/" className="btn btn-secondary">
          ← Back
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="page-status">Loading notice...</div>
      ) : isEditing && !initialValues ? (
        <div className="empty-state">
          <p>Could not load this notice.</p>
          <Link to="/" className="btn btn-primary">
            Back to Dashboard
          </Link>
        </div>
      ) : (
        <NoticeForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel={isEditing ? 'Update Notice' : 'Save Notice'}
        />
      )}
    </main>
  );
}
