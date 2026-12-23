import { CATEGORIES, LEVELS, SORT_OPTIONS, STATUS_OPTIONS } from "../../constants/index.js";
import { inputStyle } from "../UI/index.js";
import { useSubjectContext } from "../../context/SubjectContext.jsx";

export function SubjectFilters() {
  const { filters, sortBy, setFilter, setSortBy, filteredSubjects } = useSubjectContext();

  const sel = { ...inputStyle(), padding: "0.5rem 0.75rem", cursor: "pointer" };

  return (
    <div style={{
      background: "var(--bg-surface)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-lg)",
      padding: "1rem 1.25rem",
      marginBottom: "1.5rem",
      display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center",
    }}>
      <input
        type="search"
        placeholder="Search by name, code, or instructor…"
        value={filters.search}
        onChange={(e) => setFilter("search", e.target.value)}
        style={{ ...inputStyle(), flex: "1 1 220px", padding: "0.55rem 0.85rem" }}
        aria-label="Search subjects"
      />
      <select value={filters.category} onChange={(e) => setFilter("category", e.target.value)} style={sel} aria-label="Filter by category">
        <option value="All">All Categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select value={filters.level} onChange={(e) => setFilter("level", e.target.value)} style={sel} aria-label="Filter by level">
        <option value="All">All Levels</option>
        {LEVELS.map((l) => <option key={l}>{l}</option>)}
      </select>
      <select value={filters.status} onChange={(e) => setFilter("status", e.target.value)} style={sel} aria-label="Filter by status">
        {STATUS_OPTIONS.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={sel} aria-label="Sort subjects">
        {SORT_OPTIONS.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </select>
      <span style={{ fontSize: "0.75rem", color: "var(--text-ghost)", fontFamily: "var(--font-display)", marginLeft: "auto", whiteSpace: "nowrap" }}>
        {filteredSubjects.length} result{filteredSubjects.length !== 1 ? "s" : ""}
      </span>
    </div>
  );
}
