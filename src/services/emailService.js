export async function sendEmail(to, subject, text) {
  console.log("Email disabled — message not sent:", { to, subject, text });
  return;
}
