const fs = require("fs");
const path = require("path");

async function runVerification() {
  console.log("Starting verification...");

  // 1. Submit Inquiry
  console.log("\n--- Submitting Inquiry ---");
  const inquiryPayload = {
    name: "Verify Inquiry Name",
    organization: "Verify Inquiry Company",
    email: "inquiry_submitter@example.com",
    phone: "9876543210",
    industry: "Entertainment",
    message: "Verify Inquiry Message"
  };

  try {
    const inquiryRes = await fetch("http://localhost:3000/api/inquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(inquiryPayload)
    });
    const inquiryJson = await inquiryRes.json();
    console.log("Inquiry Response Status:", inquiryRes.status);
    console.log("Inquiry Response Body:", inquiryJson);
  } catch (err) {
    console.error("Error submitting inquiry:", err);
  }

  // 2. Submit Career Application
  console.log("\n--- Submitting Career Application ---");
  try {
    const filePath = path.join(__dirname, "test_resume.pdf");
    const fileBuffer = fs.readFileSync(filePath);
    const fileBlob = new Blob([fileBuffer], { type: "application/pdf" });

    const formData = new FormData();
    formData.append("fullName", "Verify Candidate Name");
    formData.append("email", "candidate_submitter@example.com");
    formData.append("phone", "1234567890");
    formData.append("position", "Senior Developer");
    formData.append("resume", fileBlob, "test_resume.pdf");

    const careersRes = await fetch("http://localhost:3000/api/careers", {
      method: "POST",
      body: formData
    });
    const careersJson = await careersRes.json();
    console.log("Careers Response Status:", careersRes.status);
    console.log("Careers Response Body:", careersJson);
  } catch (err) {
    console.error("Error submitting career application:", err);
  }
}

runVerification();
