// Short-lived implicit TLS session. No retries after DATA to avoid duplicate mail.
const encoder = new TextEncoder();
const base64 = (text) => {
  const bytes = encoder.encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
};

function formatMessage(from, to, { type, name, phone, email, message }) {
  const body = [
    "BIRMAL website enquiry", type.label, "", "Name: " + name,
    "Phone: " + phone, "Email: " + email, "", message,
  ].join("\r\n");
  return [
    "From: BIRMAL Website <" + from + ">",
    "To: <" + to + ">",
    "Reply-To: <" + email + ">",
    "Date: " + new Date().toUTCString(),
    "Message-ID: <" + crypto.randomUUID() + "@birmal.in>",
    "Subject: BIRMAL website - " + type.label,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "", base64(body).match(/.{1,76}/g).join("\r\n"), ".",
  ].join("\r\n");
}

export async function sendMail(connect, mail, to, submission) {
  const socket = connect({ hostname: mail.host, port: 465 }, { secureTransport: "on" });
  const reader = socket.readable.getReader();
  const writer = socket.writable.getWriter();
  const decoder = new TextDecoder();
  let buffer = "";
  let stage = "connection";
  const timeout = setTimeout(() => socket.close().catch(() => {}), 20000);
  async function exchange(step, expected, command) {
    stage = step;
    if (command) await writer.write(encoder.encode(command + "\r\n"));
    for (let count = 0; count < 60; count++) {
      while (!buffer.includes("\r\n")) {
        const { done, value } = await reader.read();
        if (done || buffer.length > 8192) throw new Error();
        buffer += decoder.decode(value, { stream: true });
      }
      const end = buffer.indexOf("\r\n");
      const line = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      if (!line.startsWith(String(expected))) throw new Error();
      if (line[3] !== "-") return;
    }
    throw new Error();
  }

  try {
    await exchange("greeting", 220);
    await exchange("hello", 250, "EHLO birmal.in");
    await exchange("authentication", 235, "AUTH PLAIN " + base64("\0" + mail.info + "\0" + mail.password));
    await exchange("sender", 250, "MAIL FROM:<" + mail.info + ">");
    await exchange("recipient", 250, "RCPT TO:<" + to + ">");
    await exchange("data", 354, "DATA");
    await exchange("acceptance", 250, formatMessage(mail.info, to, submission));
    await writer.write(encoder.encode("QUIT\r\n")).catch(() => {});
  } catch {
    console.error("Enquiry delivery failed during " + stage);
    throw new Error("Delivery unavailable");
  } finally {
    clearTimeout(timeout);
    reader.releaseLock();
    writer.releaseLock();
    await socket.close().catch(() => {});
  }
}
