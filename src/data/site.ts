/**
 * Single source of truth for event-wide facts (dates, venue, socials).
 * Edit here — every page reads from this file.
 */
export const site = {
  name: "Anokhya 3.0",
  tagline: "Where tech meets the unforeseen",
  shortDescription:
    "Anokhya 3.0 has wrapped. The AIML tech fest at Dayananda Sagar College of Engineering ran four events on campus. Participants can download their certificates.",
  /** Flip back to true only if registration should open again. */
  registrationOpen: false,
  certificatesUrl:
    "https://drive.google.com/drive/folders/1ZuUfxJCohphEy-eRhXR7TnrE-a_Ov9BS?usp=sharing",
  date: {
    display: "Saturday, 4 December 2026",
    iso: "2026-12-04",
  },
  venue: {
    name: "DSCE Campus",
    full: "Dayananda Sagar College of Engineering, Kumaraswamy Layout, Bengaluru",
  },
  organizer: {
    department: "Department of Artificial Intelligence & Machine Learning",
    college: "Dayananda Sagar College of Engineering",
    aegis: "DSCE Innovation Council",
  },
  prizePool: "₹21,000",
  expectedFootfall: "150+",
  url: "https://anokhya.site",
  instagram: "https://instagram.com/_anokhya",
  instagramHandle: "@_anokhya",
  linkedIn: "https://www.linkedin.com/company/aimldeptdsce/posts/?feedView=all",
  linkedInLabel: "AIML Dept. DSCE",
} as const;
