import { useState, useCallback, useMemo } from "react";
import { INITIAL_SUBJECTS } from "../constants/index.js";
import { generateId, filterSubjects, sortSubjects, computeStats } from "../utils/index.js";

const DEFAULT_FILTERS = { search: "", category: "All", level: "All", status: "All" };

export function useSubjects() {
  const [subjects, setSubjects]   = useState(INITIAL_SUBJECTS);
  const [filters,  setFiltersMap] = useState(DEFAULT_FILTERS);
  const [sortBy,   setSortBy]     = useState("name");

  const filteredSubjects = useMemo(
    () => sortSubjects(filterSubjects(subjects, filters), sortBy),
    [subjects, filters, sortBy]
  );

  const stats = useMemo(() => computeStats(subjects), [subjects]);

  const setFilter = useCallback((key, value) =>
    setFiltersMap((prev) => ({ ...prev, [key]: value })), []);

  const resetFilters = useCallback(() => {
    setFiltersMap(DEFAULT_FILTERS);
    setSortBy("name");
  }, []);

  const createSubject = useCallback((data) => {
    const subject = { ...data, id: generateId(), createdAt: new Date().toISOString() };
    setSubjects((prev) => [...prev, subject]);
    return subject;
  }, []);

  const updateSubject = useCallback((id, data) =>
    setSubjects((prev) =>
      prev.map((s) => s.id === id ? { ...s, ...data, updatedAt: new Date().toISOString() } : s)
    ), []);

  const deleteSubject = useCallback((id) =>
    setSubjects((prev) => prev.filter((s) => s.id !== id)), []);

  const toggleActive = useCallback((id) =>
    setSubjects((prev) =>
      prev.map((s) => s.id === id ? { ...s, active: !s.active } : s)
    ), []);

  return {
    subjects, filteredSubjects, stats,
    filters, sortBy, setFilter, setSortBy, resetFilters,
    createSubject, updateSubject, deleteSubject, toggleActive,
  };
}
