export const SECURE_COPY = {
  eyebrow: "Message security",
  title: "Protected from send to read.",
  text: "Every message is encrypted while it travels and while it is stored. Your company's data is kept apart from everyone else's, and your admins decide who can sign in, and on which devices.",
};

/** What happens to one message, in the order it happens. */
export const SECURE_STEPS = [
  { title: "Priya sends a message", text: "She chats as usual. There is nothing extra to turn on." },
  { title: "It travels encrypted", text: "Anyone watching the network sees only scrambled text." },
  { title: "It is stored locked", text: "Saved encrypted, in a database only her company uses." },
  { title: "Rahul reads it", text: "It opens in his chat, once he is signed in to Connect." },
];

/** The message Priya sends in the app's own story (ConnectStoryScenes). */
export const SECURE_MESSAGE = "Can we lock the launch date?";

export const GLYPHS = "aK7#xZ2$r9vL4*sT0&bf8+e3=hY6";

/** `text` with its first characters scrambled, up to `share` (0 → 1) of it. The same letters always give the same code. */
export const scramble = (text: string, share: number) =>
  Array.from(text, (char, i) => (i < share * text.length ? GLYPHS[(char.charCodeAt(0) * 7 + i * 13) % GLYPHS.length] : char)).join("");
