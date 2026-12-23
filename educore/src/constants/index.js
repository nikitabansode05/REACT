export const CATEGORIES = [
  "Science", "Mathematics", "Humanities",
  "Arts", "Technology", "Language", "Physical Education",
];

export const LEVELS = ["Beginner", "Intermediate", "Advanced", "Expert"];

export const SORT_OPTIONS = [
  { value: "name",    label: "Sort: Name"    },
  { value: "code",    label: "Sort: Code"    },
  { value: "credits", label: "Sort: Credits" },
  { value: "date",    label: "Sort: Newest"  },
];

export const STATUS_OPTIONS = ["All", "Active", "Inactive"];

export const CATEGORY_COLORS = {
  Science:            "#6366f1",
  Mathematics:        "#8b5cf6",
  Humanities:         "#14b8a6",
  Arts:               "#f43f5e",
  Technology:         "#0ea5e9",
  Language:           "#84cc16",
  "Physical Education": "#fb923c",
};

export const LEVEL_COLORS = {
  Beginner:     "#22c55e",
  Intermediate: "#f59e0b",
  Advanced:     "#f97316",
  Expert:       "#ec4899",
};

export const MODAL_MODES = {
  CREATE: "create",
  EDIT:   "edit",
  VIEW:   "view",
};

export const TOAST_TYPES = {
  SUCCESS: "success",
  ERROR:   "error",
  INFO:    "info",
};

export const EMPTY_SUBJECT_FORM = {
  name:        "",
  code:        "",
  category:    CATEGORIES[0],
  level:       LEVELS[0],
  credits:     3,
  instructor:  "",
  description: "",
  active:      true,
};

export const INITIAL_SUBJECTS = [
  {
    id: "s1",
    name: "Quantum Physics",
    code: "PHY401",
    category: "Science",
    level: "Advanced",
    credits: 4,
    instructor: "Dr. Elena Vasquez",
    description: "Exploring wave-particle duality, quantum entanglement, and the Schrödinger equation with real-world applications.",
    active: true,
    createdAt: new Date("2024-01-15").toISOString(),
  },
  {
    id: "s2",
    name: "Linear Algebra",
    code: "MAT202",
    category: "Mathematics",
    level: "Intermediate",
    credits: 3,
    instructor: "Prof. James Okafor",
    description: "Vectors, matrices, eigenvalues, and linear transformations through rigorous proofs and computation.",
    active: true,
    createdAt: new Date("2024-02-20").toISOString(),
  },
  {
    id: "s3",
    name: "Modern Literature",
    code: "HUM310",
    category: "Humanities",
    level: "Intermediate",
    credits: 3,
    instructor: "Dr. Sofia Marchetti",
    description: "Critical analysis of 20th-century literary movements and their cultural, political, and philosophical contexts.",
    active: false,
    createdAt: new Date("2024-03-10").toISOString(),
  },
  {
    id: "s4",
    name: "Machine Learning",
    code: "TEC501",
    category: "Technology",
    level: "Advanced",
    credits: 4,
    instructor: "Dr. Ravi Krishnamurthy",
    description: "Supervised and unsupervised learning, neural networks, and practical ML pipeline design.",
    active: true,
    createdAt: new Date("2024-04-05").toISOString(),
  },
  {
    id: "s5",
    name: "Expressive Painting",
    code: "ART104",
    category: "Arts",
    level: "Beginner",
    credits: 2,
    instructor: "Ms. Yuki Tanaka",
    description: "Acrylic and oil painting techniques with an emphasis on personal expression and color theory.",
    active: true,
    createdAt: new Date("2024-04-18").toISOString(),
  },
];
