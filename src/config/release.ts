/**
 * Website copy for features that are built but not live for customers yet.
 *
 * End-to-end encryption and chat backup are on the Connect app's staging branch,
 * not on main. Set this to true on the day they reach production; the FAQ,
 * messaging FAQ, Features, and Security pages pick them up from here.
 */
export const E2E_RELEASED: boolean = false;

/**
 * Settings → Plan & Billing (plan, more users, autopay, invoices) is on the Connect
 * app's staging branch, not on main. Set this to true on the day it reaches production;
 * the Settings feature page then shows it.
 */
export const PLAN_BILLING_RELEASED: boolean = false;

/** Mirrors the app's own "Your chats and calls are private" screen (E2EInfoModal.jsx). */
export const E2E_ANSWER =
  "Yes. In direct and group chats, messages, files, and calls are end-to-end encrypted, so only the people in the chat can open them — not Connect, and not your company's admins. A chat switches to end-to-end encryption once everyone in it uses a supported app version. Reactions, polls, and scheduled meetings are protected in transit but are not end-to-end encrypted.";

/**
 * The backend can delete Connect chats, files, and call history after 90 days
 * (Empayro-Backend, chatRetention.job.js). It runs only when the server has
 * CHAT_RETENTION_ENABLED=true. Set this to true when it is on in production;
 * the Privacy Policy and Security pages then say so.
 */
export const CHAT_RETENTION_RELEASED: boolean = false;
