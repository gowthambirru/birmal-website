import { connect } from "cloudflare:sockets";
import { enquiry } from "../../server/enquiry.mjs";
import { sendMail } from "../../server/smtp.mjs";

export function onRequest({ request, env }) {
  return enquiry(request, env, (mail, to, submission) => sendMail(connect, mail, to, submission));
}
