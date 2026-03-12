export async function sendSms(to, message) {
  console.log("SMS disabled — message not sent:", { to, message });
  return;
}
