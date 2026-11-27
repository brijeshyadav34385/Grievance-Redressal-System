const PRIORITIES = ["HIGH", "MEDIUM", "LOW"];
const CATEGORIES = [
  "Other",
  "Harassment",
  "Safety",
  "Academic",
  "Accounts",
  "IT",
  "Infrastructure",
  "Hostel & Mess",
  "Library",
  "Medical",
  "Transport",
];

const DEPARTMENTS = {
  Harassment: "Student Welfare & Grievance Cell",
  Safety: "Campus Safety & Facilities",
  Academic: "Academic Affairs",
  Accounts: "Finance & Accounts",
  IT: "IT & Systems",
  Infrastructure: "Facilities & Maintenance",
  "Hostel & Mess": "Hostel Administration",
  Library: "Library Services",
  Medical: "Health Services",
  Transport: "Transport Services",
};

function normalizePriority(value) {
  const priority = typeof value === "string" ? value.toUpperCase() : "";
  if (priority.includes("HIGH") || priority.includes("CRITICAL") || priority.includes("URGENT")) {
    return "HIGH";
  }
  if (priority.includes("MEDIUM") || priority.includes("MODERATE")) {
    return "MEDIUM";
  }
  if (priority.includes("LOW")) {
    return "LOW";
  }
  return "LOW";
}

function normalizeCategory(value) {
  if (typeof value !== "string") {
    return "Other";
  }

  const category = CATEGORIES.find(
    (item) => item.toLowerCase() === value.trim().toLowerCase()
  );
  return category || "Other";
}

function validateAiAnalysis(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      isValid: false,
      data: null,
      errors: ["Analysis must be an object."],
    };
  }

  const priority = normalizePriority(raw.priority);
  const category = normalizeCategory(raw.category);
  const rawConfidence = Number(raw.confidence);
  const confidence = Number.isFinite(rawConfidence)
    ? Math.min(1, Math.max(0, rawConfidence))
    : 0.5;
  const reason = typeof raw.reason === "string" && raw.reason.trim()
    ? raw.reason.trim().slice(0, 1000)
    : "Automated review completed.";
  const recommendedDepartment =
    typeof raw.recommendedDepartment === "string" && raw.recommendedDepartment.trim()
      ? raw.recommendedDepartment.trim().slice(0, 100)
      : DEPARTMENTS[category] || "General Administration";

  return {
    isValid: true,
    data: {
      priority,
      category,
      recommendedDepartment,
      reason,
      confidence,
      requiresUrgentReview: priority === "HIGH" || raw.requiresUrgentReview === true,
    },
    errors: [],
  };
}

module.exports = { validateAiAnalysis };
