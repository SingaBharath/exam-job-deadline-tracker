export default function FilterBar({ filters, onChange }) {
  function updateField(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <section className="filter-bar" aria-label="Search and filter notices">
      <input
        type="search"
        placeholder="Search by title..."
        value={filters.search}
        onChange={(e) => updateField('search', e.target.value)}
        aria-label="Search notices by title"
      />
      <select
        value={filters.category}
        onChange={(e) => updateField('category', e.target.value)}
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        <option value="exam">Exam</option>
        <option value="job">Job</option>
      </select>
      <select
        value={filters.status}
        onChange={(e) => updateField('status', e.target.value)}
        aria-label="Filter by status"
      >
        <option value="">All Statuses</option>
        <option value="saved">Saved</option>
        <option value="applied">Applied</option>
        <option value="done">Done</option>
      </select>
      <select
        value={filters.sort}
        onChange={(e) => updateField('sort', e.target.value)}
        aria-label="Sort by deadline"
      >
        <option value="asc">Deadline: Soonest first</option>
        <option value="desc">Deadline: Latest first</option>
      </select>
    </section>
  );
}
