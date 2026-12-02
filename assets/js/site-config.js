/* ============================================================
   SITE SETTINGS — this is the only file you need to edit
   to change the phone numbers, fax number, portal and supplement links,
   or holiday closures.
   Type each value between the quotes, save, and push.
   ============================================================ */
window.SITE_CONFIG = {
  // Phone and fax numbers, written the way they should appear on the site.
  // Every page fills these in automatically, including the tap-to-call links.
  // If the office number changes, also update it by hand in the Google search
  // description near the top of contact.html (the <meta name="description"> line).
  officePhone: "402-249-0377",
  counselingPhone: "402-937-1920",
  fax: "402-739-8915",
  counselingFax: "402-383-9099",

  // InSync "inTouch" patient portal sign-in address.
  // Get the exact link from InSync — it usually looks like
  // "https://XXXXintouch.insynchcs.com/Login"
  portalUrl: "https://renewedhealthoutreachintouch.insynchcs.com/",

  // Fullscript supplement store link (the "Supplements" button).
  fullscriptUrl: "https://us.fullscript.com/welcome/jfuehrer",

  // Holiday closures. A notice listing all of these dates shows at the top of
  // every page (and under the hours on the Contact page) starting on
  // holidayNoticeFrom, and disappears on its own starting holidayNoticeRemoveOn.
  // Dates are written "YYYY-MM-DD". For next year, change all three.
  holidayNoticeFrom: "2026-12-01",
  holidayNoticeRemoveOn: "2027-01-04",
  holidayClosures: [
    { date: "2026-12-24", name: "Christmas Eve" },
    { date: "2026-12-25", name: "Christmas Day" },
    { date: "2026-12-31", name: "New Year's Eve" },
    { date: "2027-01-01", name: "New Year's Day" }
  ],

  // Optional: Weave Text Connect chat bubble.
  // In Weave's Text Connect setup page, copy ONLY the address inside src="..."
  // (it ends in widget.js). Leave blank to hide the chat bubble.
  weaveTextConnectSrc: ""
};
