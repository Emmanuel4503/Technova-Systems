// In-memory storage for demo purposes (swap for a database later)
const submissions = [];

// Handles new form submissions
const submitForm = (req, res) => {
  const { fullName, email, phone, company, subject, message } = req.body;

  if (!fullName || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Full name, email, and message are required.",
    });
  }

  const newSubmission = {
    id: submissions.length + 1,
    fullName,
    email,
    phone: phone || "",
    company: company || "",
    subject: subject || "General Inquiry",
    message,
    submittedAt: new Date().toISOString(),
  };

  submissions.push(newSubmission);

  console.log("New form submission received:", newSubmission);

  return res.status(201).json({
    success: true,
    message: "Thank you! Your message has been received.",
    data: newSubmission,
  });
};

// Returns all submissions (handy for testing in the browser/Postman)
const getSubmissions = (req, res) => {
  return res.status(200).json({
    success: true,
    count: submissions.length,
    data: submissions,
  });
};

module.exports = { submitForm, getSubmissions };