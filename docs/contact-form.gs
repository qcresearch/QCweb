/**
 * Contact form → info@quantumcare.science. Google Apps Script web app, run by
 * the company's Google Workspace account. Setup: docs/CONTACT-FORM.md.
 * Field names and length limits match src/components/sections/ContactForm.tsx.
 */
const TO = "info@quantumcare.science";

function doPost(e) {
  const field = (name, max) => String(e.parameter[name] || "").trim().slice(0, max);
  const name = field("name", 100);
  const email = field("email", 200);
  const topic = field("topic", 100);
  const message = field("message", 5000);

  // "extra" is hidden from people: only bots fill it in.
  const valid = name && message && !field("extra", 1) && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email);
  if (valid) {
    MailApp.sendEmail({
      to: TO,
      replyTo: email,
      name: "Quantum Care website",
      subject: `[Website] ${topic}: ${name}`.replace(/\s+/g, " "),
      body: `Name: ${name}\nE-mail: ${email}\nTopic: ${topic}\n\n${message}`,
    });
  }
  return ContentService.createTextOutput(valid ? "sent" : "invalid");
}
