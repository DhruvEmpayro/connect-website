import Link from "next/link";
import { H3, type LegalSection, Mailto, Table } from "./LegalParts";
import { legalText } from "./legalText";

/**
 * The Cookie Policy. Names and times come from the backend (sessionCookies.js, deviceIdentity.js,
 * mfa.controller.js, user.controller.js) and the Connect frontend's localStorage keys.
 */
export const cookieSections: LegalSection[] = [
  {
    id: "what",
    title: "What cookies are",
    short: "Cookies and browser storage are small notes that a website keeps in your browser.",
    content: (
      <>
        <p>
          A <strong className={legalText.strong}>cookie</strong> is sent back to the service with each request. That is how Connect
          knows you are still signed in.
        </p>
        <p>
          <strong className={legalText.strong}>Browser storage</strong> (localStorage, sessionStorage, and IndexedDB) stays in your
          browser and mostly remembers how you like Connect to look and work.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "On this website",
    short: "This website sets no cookies of its own, and has no advertising or analytics trackers.",
    content: (
      <>
        <p>
          You can read every page of connect.empayro.com without a cookie from us. That is why you do not see a cookie banner
          here.
        </p>
        <p>
          Some pictures load from our file storage on Amazon Web Services, which receives your IP address in order to send them.
          If you open a link to another site, such as an app store, that site’s own cookie policy applies.
        </p>
      </>
    ),
  },
  {
    id: "app-cookies",
    title: "Cookies in the Connect app",
    short: "The app uses only the cookies it needs to sign you in and keep your account safe.",
    content: (
      <>
        <Table
          head={["Cookie", "What it does", "How long it stays"]}
          rows={[
            ["connectToken", "Keeps you signed in to Connect.", "Until you sign out or close the browser"],
            ["userToken", "Keeps you signed in to EMPAYRO, if your company’s plan includes it.", "Until you sign out or close the browser"],
            ["empDeviceId", "A random ID that recognizes this browser, for device limits and your list of signed-in devices.", "2 years"],
            ["mfaChallengeToken", "Holds your place while you enter a two-factor code.", "5 minutes"],
            ["mfaTrustedDevice", "Skips the two-factor code on a device you chose to trust.", "30 days, unless your company sets another time"],
            ["userDeviceToken", "Lets the desktop app sign you in with your PIN.", "30 days"],
          ]}
        />
        <p>These cookies are sent only over encrypted connections. Without them, you cannot sign in.</p>
      </>
    ),
  },
  {
    id: "app-storage",
    title: "Browser storage in the Connect app",
    short: "Your settings stay in your browser until you clear them.",
    content: (
      <>
        <Table
          head={["What is stored", "Why"]}
          rows={[
            ["Look and layout", "Remembers your theme, sidebar, panel widths, and list or grid view."],
            ["Notifications and calls", "Remembers your notification sound and video background, and lets you return to a call after a reload."],
            ["Sign-in help", "Remembers your email and company ID if you choose Remember me. Your password is never stored."],
            ["Unsent drafts", "Keeps a message you have started but not sent."],
          ]}
        />
        <H3>Services that load in the app</H3>
        <p>
          The Connect app gets its font from Google Fonts, and emoji images and the video background tool from jsDelivr. They
          receive your IP address in order to send these files.
        </p>
      </>
    ),
  },
  {
    id: "control",
    title: "Your choices",
    short: "You can clear or block cookies in your browser at any time.",
    content: (
      <>
        <ul className={legalText.list}>
          <li>
            <strong className={legalText.strong}>If you clear them,</strong> you are signed out, your settings return to normal, and your
            browser counts as a new device.
          </li>
          <li>
            <strong className={legalText.strong}>If you block them,</strong> this website still works, but you cannot sign in to Connect.
          </li>
        </ul>
        <p>You will find these controls in your browser’s privacy settings.</p>
      </>
    ),
  },
  {
    id: "changes-contact",
    title: "Changes and contact",
    short: "If we start using another kind of cookie, we will list it here first and ask when the law requires it.",
    content: (
      <p>
        Questions? Email <Mailto />. Our{" "}
        <Link href="/privacy-policy" className={legalText.link}>
          Privacy Policy
        </Link>{" "}
        explains how we handle personal information.
      </p>
    ),
  },
];
