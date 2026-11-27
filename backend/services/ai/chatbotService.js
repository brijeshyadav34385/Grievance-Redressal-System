const Complaint = require("../../model/Complaint");

const SUGGESTIONS = [
  "Check my complaint status",
  "How do priority levels work?",
  "Help me draft a grievance",
  "Which categories are available?",
];

const STATUS_LABELS = {
  notProcessed: "Not processed yet",
  pending: "Under review",
  closed: "Closed",
};

async function getComplaintStatus(studentId) {
  const complaints = await Complaint.find({ studentId })
    .select("title complaint complaintType status aiAnalysis priorityOverride createdAt")
    .populate("complaintType", "name")
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  if (complaints.length === 0) {
    return "I couldn't find any complaints linked to your account yet.";
  }

  const items = complaints.map((complaint) => {
    const summary = complaint.title || complaint.complaint.slice(0, 80);
    const category = complaint.complaintType?.name || complaint.aiAnalysis?.category || "General";
    const status = STATUS_LABELS[complaint.status] || "Status unavailable";
    return `- ${summary} (${category}): ${status}`;
  });

  return `Here are your latest complaint updates:\n${items.join("\n")}`;
}

async function handleStudentChat(message, history = [], studentId) {
  if (typeof message !== "string" || !message.trim()) {
    throw new TypeError("A non-empty message is required.");
  }
  if (!studentId) {
    throw new TypeError("An authenticated student ID is required.");
  }
  if (!Array.isArray(history)) {
    throw new TypeError("Chat history must be an array.");
  }
  if (history.length > 20) {
    throw new RangeError("Chat history exceeds the supported length.");
  }

  const question = message.trim().toLowerCase();
  let reply;

  if (/\b(status|track|tracking|progress|my complaints?|my grievances?)\b/.test(question)) {
    reply = await getComplaintStatus(studentId);
  } else if (/\b(priority|urgent|high|medium|low)\b/.test(question)) {
    reply = "High priority is reserved for serious safety, harassment, or urgent welfare risks. Medium priority covers time-sensitive academic, account, IT, or health issues. Routine requests are usually low priority; administrators review every submission.";
  } else if (/\b(category|categories|type|types)\b/.test(question)) {
    reply = "Common categories include Hostel & Mess, Wi-Fi & Network, Classroom & Infrastructure, Library & Learning Resources, and Academic & Examination. Choose the closest match when submitting your grievance.";
  } else if (/\b(draft|write|improve|wording)\b/.test(question)) {
    reply = "A clear grievance should explain what happened, when and where it happened, who or what is affected, and what resolution you need. Include relevant evidence, but avoid sharing passwords or other sensitive information.";
  } else {
    reply = "I can help you check complaint status, understand priority levels, choose a category, or improve a grievance draft. What would you like help with?";
  }

  return {
    reply,
    suggestions: SUGGESTIONS,
  };
}

module.exports = { handleStudentChat };
