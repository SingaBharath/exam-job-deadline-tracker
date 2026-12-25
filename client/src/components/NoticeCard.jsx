import { Link } from 'react-router-dom';

function getDeadlineState(deadlineStr) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const due = new Date(deadlineStr);
  const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate());

  const diffDays = Math.round((dueDay - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: 'Expired', className: 'expired', diffDays };
  }
  if (diffDays <= 7) {
    const label = diffDays === 0 ? 'Due Today' : `${diffDays}d left`;
    return { label, className: 'urgent', diffDays };
  }
  return { label: `${diffDays}d left`, className: 'normal', diffDays };
}

export default function NoticeCard({ notice, onDelete, deleting }) {
  const deadlineState = getDeadlineState(notice.deadline);
  const formattedDate = new Date(notice.deadline).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className={`notice-card ${deadlineState.className}`}>
      <div className="notice-header">
        <div>
          <h3 className="notice-title">{notice.title}</h3>
          <p className="notice-org">{notice.organisation}</p>
        </div>
        <span className={`badge badge-deadline-${deadlineState.className}`}>
          {deadlineState.label}
        </span>
      </div>

      <div className="notice-meta">
        <span className="badge badge-category">{notice.category}</span>
        <span className={`badge badge-status-${notice.status}`}>
          {notice.status}
        </span>
        <span className="notice-date">Deadline: {formattedDate}</span>
      </div>

      {notice.notes && <p className="notice-notes">{notice.notes}</p>}

      <div className="notice-actions">
        {notice.officialLink && (
          <a
            href={notice.officialLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            Official Link ↗
          </a>
        )}
        <Link to={`/notices/${notice._id}/edit`} className="btn btn-secondary btn-sm">
          Edit
        </Link>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(notice._id)}
          disabled={deleting}
        >
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </article>
  );
}
