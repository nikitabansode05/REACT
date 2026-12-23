export const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

export const filterSubjects = (subjects, { search, category, level, status }) => {
  const q = search.toLowerCase();
  return subjects.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(q) ||
      s.code.toLowerCase().includes(q) ||
      s.instructor.toLowerCase().includes(q);
    const matchCategory = category === "All" || s.category === category;
    const matchLevel    = level    === "All" || s.level    === level;
    const matchStatus   =
      status === "All" ? true :
      status === "Active" ? s.active : !s.active;
    return matchSearch && matchCategory && matchLevel && matchStatus;
  });
};

export const sortSubjects = (subjects, sortBy) =>
  [...subjects].sort((a, b) => {
    if (sortBy === "name")    return a.name.localeCompare(b.name);
    if (sortBy === "code")    return a.code.localeCompare(b.code);
    if (sortBy === "credits") return b.credits - a.credits;
    if (sortBy === "date")    return new Date(b.createdAt) - new Date(a.createdAt);
    return 0;
  });

export const computeStats = (subjects) => ({
  total:        subjects.length,
  active:       subjects.filter((s) => s.active).length,
  categories:   new Set(subjects.map((s) => s.category)).size,
  totalCredits: subjects.reduce((acc, s) => acc + s.credits, 0),
});

export const validateSubjectForm = (form) => {
  const errors = {};
  if (!form.name.trim())       errors.name       = "Subject name is required";
  if (!form.code.trim())       errors.code       = "Subject code is required";
  if (!form.instructor.trim()) errors.instructor = "Instructor is required";
  if (form.credits < 1 || form.credits > 10)
    errors.credits = "Credits must be 1–10";
  return errors;
};
