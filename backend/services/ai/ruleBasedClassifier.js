const CATEGORY_RULES = [
  {
    category: "Harassment",
    department: "Student Welfare & Grievance Cell",
    priority: "HIGH",
    urgent: true,
    keywords: ["ragging", "harassment", "bullying", "bully", "assault", "stalking", "sexual abuse", "threatened"],
  },
  {
    category: "Safety",
    department: "Campus Safety & Facilities",
    priority: "HIGH",
    urgent: true,
    keywords: ["fire", "sparking", "short circuit", "electric shock", "exposed wire", "gas leak", "smoke", "structural collapse"],
  },
  {
    category: "Accounts",
    department: "Finance & Accounts",
    priority: "MEDIUM",
    keywords: ["fee", "payment", "refund", "scholarship", "receipt", "transaction", "deducted", "billing"],
  },
  {
    category: "IT",
    department: "IT & Systems",
    priority: "MEDIUM",
    keywords: ["wi-fi", "wifi", "internet", "network", "computer", "portal", "server", "software", "login"],
  },
  {
    category: "Academic",
    department: "Academic Affairs",
    priority: "MEDIUM",
    keywords: ["exam", "examination", "admit card", "hall ticket", "semester", "syllabus", "marks", "grade", "attendance"],
  },
  {
    category: "Hostel & Mess",
    department: "Hostel Administration",
    priority: "LOW",
    keywords: ["hostel", "mess", "dining", "roommate", "dormitory"],
  },
  {
    category: "Library",
    department: "Library Services",
    priority: "LOW",
    keywords: ["library", "book", "reading room", "catalog"],
  },
  {
    category: "Medical",
    department: "Health Services",
    priority: "MEDIUM",
    keywords: ["medical", "clinic", "doctor", "health", "ambulance", "injury"],
  },
  {
    category: "Transport",
    department: "Transport Services",
    priority: "LOW",
    keywords: ["bus", "transport", "shuttle", "parking"],
  },
  {
    category: "Infrastructure",
    department: "Facilities & Maintenance",
    priority: "LOW",
    keywords: ["classroom", "bench", "projector", "whiteboard", "marker", "building", "water", "leak", "repair", "maintenance"],
  },
];

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function classifyWithRules(text, categoryName = "") {
  const complaint = typeof text === "string" ? text.trim().toLowerCase() : "";
  const suppliedCategory = typeof categoryName === "string" ? categoryName.trim().toLowerCase() : "";
  const match = CATEGORY_RULES.find((rule) => includesAny(complaint, rule.keywords))
    || CATEGORY_RULES.find((rule) => includesAny(suppliedCategory, rule.keywords));

  const category = match?.category || (typeof categoryName === "string" && categoryName.trim()) || "Other";
  const priority = match?.priority || "LOW";
  const requiresUrgentReview = match?.urgent === true;

  return {
    priority,
    category,
    recommendedDepartment: match?.department || "General Administration",
    reason: match
      ? `The grievance mentions ${match.category.toLowerCase()}-related concerns.`
      : "The grievance needs review by the general administration team.",
    confidence: match ? 0.82 : 0.55,
    requiresUrgentReview,
  };
}

module.exports = { classifyWithRules };
