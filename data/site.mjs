/* ==========================================================================
   Single source of truth for every page on the site.
   Edit here, then run `node build.mjs` to regenerate the HTML.

   Anything tagged REVIEW: is content I derived from claims already on the
   site rather than from a document you gave me — worth a read-through before
   you consider it final.
   ========================================================================== */

export const site = {
  name: "Vasyl Rakivnenko",
  role: "AI Engineer",
  origin: "https://vasylrakivnenko.github.io",
  email: "vasyl@stanford.edu",
  cv: "/cv/Vasyl_Rakivnenko_CV.pdf",
  linkedin: "https://www.linkedin.com/in/rakivnenkov",
  x: "https://x.com/rakivnenkow",
  github: "https://github.com/vasylrakivnenko",
  scholar: "https://scholar.google.com/citations?user=nCEO29EAAAAJ",
  calendly:
    "https://calendly.com/vasyl-stanford/fractional-chief-ai-discovery-call",
  description:
    "AI Engineer at Stanford. I teach engineers and managers how to use and supervise AI coding agents.",
};

/* ------------------------------------------------------------ intro ---- */

export const intro = {
  photo: { src: "/assets/vasyl.jpg", alt: "Vasyl Rakivnenko" },
  body: "I run workshops on how to use and supervise AI coding agents for managers and software engineers, at Stanford (TECH 43) and privately.",
};

/* ------------------------------------------------------- experience ---- */
/* Headlines only. Detail lives on /cv/. */

export const experience = [
  { when: "2025 – now", role: "AI Technical Lead", org: "Stanford University" },
  { when: "2026 – now", role: "Instructor", org: "Stanford University" },
  { when: "2024 – now", role: "Research Affiliate", org: "Stanford University" },
  { when: "2022 – 2024", role: "Founder, CTO", org: "Ingest AI Labs" },
  { when: "2020 – 2022", role: "Founder, CTO", org: "Alko Prevent" },
  { when: "2015 – 2022", role: "Co-Founder, CEO", org: "Servired" },
];

/* -------------------------------------------------------- education ---- */

export const education = [
  { when: "2023", role: "Stanford Executive Program (SEP)", org: "Stanford GSB" },
  { when: "2018 – 2020", role: "MBA", org: "Kozminski University" },
  { when: "2008 – 2011", role: "BBA", org: "Mondragon Unibertsitatea" },
];

/* --------------------------------------------------------- speaking ---- */

export const speaking = {
  photos: [
    {
      src: "/assets/tech43-q3-2026.jpg",
      alt: "TECH 43 at Stanford, Autumn 2026",
    },
    {
      src: "/assets/Speaking_at_Stanford_GSB_1781543654823-DjnrncIt.jpg",
      alt: "Speaking at Stanford Executive Program, 2024",
    },
    {
      src: "/assets/Teaching_AI_at_Stanford_CSP_1781543611704-BktDRNav.jpg",
      alt: "TECH 43 at Stanford, Spring 2026",
    },
    {
      src: "/assets/Speaking_at_Stanford_IT_Conference_1781543884835-TuZP-RYM.jpg",
      alt: "Stanford IT Conference — Agentic Coding, 2025",
    },
    {
      src: "/assets/1702346092406_1781039882681-CreCwZNO.jpg",
      alt: "Speaking at PLUGandPLAY, Mountain View",
    },
    {
      src: "/assets/Speaking_at_University_of_Nevada_Las_Vegas_(UNLV)_1781543835166-dkCJ6Z1k.png",
      alt: "18th International Conference on Gambling & Risk Taking, UNLV",
    },
    {
      src: "/assets/Speaking_at_Network_VC_event_1781544156039-CIKeLDQi.jpg",
      alt: "Judging for Silicon Valley Pitch event",
    },
    {
      src: "/assets/Speaking_at_Google_1781544157456-CGH99UCD.jpg",
      alt: "Workshop at the SV Google Developer Group, 2024",
    },
  ],
};

/* ------------------------------------------------- research & blog ----- */
/* One dated stream. Papers, the patent and the blog in the same list, tagged
   by kind — an engineer's output is one body of work, not three sections. */

export const research = {
  title: "Research & Blog",
  lede: "Papers, a patent, and write-ups of the things that surprised me — benchmarks, reproductions, post-mortems.",
  items: [
    {
      kind: "Paper",
      date: "Jun 2024",
      title: "Bias in Text Embedding Models",
      where: "arXiv:2406.12138 · with N. Maslej, J. Cervi, V. Zhukov",
      href: "https://arxiv.org/abs/2406.12138",
    },
    {
      kind: "Patent",
      date: "Sep 2025",
      title: "Method for remote control of alcohol content in exhaled air",
      where: "PL247981B1 granted · EP4060527A1",
      href: "https://patents.google.com/patent/PL247981B1/en",
    },
  ],
  blog: [
    {
      // no date yet: undated entries sort to the top
      title: "SAICA-Bench: Is the Most Expensive Model the Best Code Reviewer?",
      where: "Towards AI",
      href: "https://medium.com/towards-artificial-intelligence/saica-bench-is-the-most-expensive-model-the-best-code-reviewer-69bdac0ee3f8",
    },
    {
      date: "Dec 2025",
      title:
        "Deep Compression, 2015: How Much More Can We Squeeze in 2025?",
      where: "Towards AI",
      href: "https://medium.com/@rakivnenko",
    },
    {
      date: "Nov 2025",
      title:
        "How a Simple Python Script Outran GPT-5 and Other State-of-the-Art Vision LLMs on a Legal OCR Task",
      where: "Data Science Collective",
      href: "https://medium.com/@rakivnenko",
    },
    {
      date: "Sep 2025",
      title:
        "A 1989 ConvNet: What’s Changed Since Karpathy Updated LeCun’s 33-Year-Old Code",
      where: "GenerativeAI.pub",
      href: "https://medium.com/@rakivnenko",
    },
    {
      date: "Oct 2024",
      title:
        "Toward Responsible AI: Uncovering Gender Bias in Leading Embedding Models",
      where: "Forbes",
      href: "https://www.forbes.com/councils/forbesbusinessdevelopmentcouncil/2024/10/01/toward-responsible-ai-uncovering-gender-bias-in-leading-embedding-models/",
    },
  ],
};
