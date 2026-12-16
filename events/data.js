/* =========================================================
   Events: the only file you need to edit to add one.

   Copy a block, fill it in, save. Newest first isn't required: the page sorts by date.

   {
     type: "speaking" | "hosting" | "attending",   // hosting = MC / host / organiser
     date: "2025-03",          // "YYYY-MM" or "YYYY-MM-DD"
     title: "Talk or event title",
     event: "Event / community name",
     place: "Venue, City" ,    // or "Virtual"
     role: "Speaker",          // optional label, e.g. "MC", "Host", "Panelist", "Workshop"
     text: "A few lines about it: what you did, who was there, what you took away.",
     points: ["Optional", "bullet", "list"],          // optional (e.g. talk agenda)
     images: [                                         // first one is the cover; more = gallery
       { src: "/assets/events/my-photo.webp", alt: "What's in the photo", pos: "center 30%" },
     ],
     links: [{ label: "Slides", href: "https://…" }],  // optional
     home: true,               // optional: show it in the Talks & Events row on the portfolio home page (up to 4)
   },

   Photos: put them in /assets/events/ (WebP, ~1200px wide is plenty).
   ========================================================= */
window.EVENTS = [
  /* ---------------- Speaking ---------------- */
  {
    type: "speaking",
    date: "2025-03",
    title: "Practical Guide to Azure OpenAI Service Integration: From Setup to Production",
    home: true,
    event: "TechNexus · Microsoft AI & Chai",
    place: "Microsoft, Bengaluru",
    role: "Speaker",
    text: "My first talk as a speaker. I took the room from creating an Azure OpenAI resource to running it in production, and finished with a live implementation demo.",
    points: [
      "Enterprise integration patterns for Azure OpenAI Service",
      "Creating an Azure OpenAI Service",
      "Deploying your Azure OpenAI model",
      "Exploring the Azure OpenAI Playground after deployment",
      "Live demo implementation",
    ],
    images: [
      { src: "/assets/community-04.webp", alt: "TechNexus speaker poster for Microsoft AI and Chai" },
      { src: "/assets/community-01.webp", alt: "Presenting on stage at Microsoft Bengaluru" },
    ],
    links: [
      { label: "Slides", href: "https://drive.google.com/file/d/1WE8posSeK7vErd_pZizyedt5ZRS1w7j5/view" },
      { label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7306864289519128576" },
      { label: "Announcement", href: "https://www.linkedin.com/posts/technexuscommunity_microsoftai-azureopenai-aiinnovation-activity-7302707221094666241-9zWP" },
    ],
  },

  /* ---------------- Hosting & MC ---------------- */
  {
    type: "hosting",
    date: "2026-11-25",
    title: "MC at the first-ever WeAreDevelopers Conference India",
    home: true,
    event: "WeAreDevelopers",
    place: "Bengaluru",
    role: "MC",
    text: "My first time hosting a stage. Almost 20 talks across two days and two stages, with hand-rewritten cue cards the night before. The nerves never quite went away; they turned into energy once the mic was on. I also met Thomas Dohmke again, two years after GitHub Constellation.",
    points: [
      "Day 1: MC for Stage 4, nine talks (spec-driven development, AI strategy, APIs at scale, agents vs. scripts…)",
      "Day 2: MC for Stage 1, hosted by IBM, ten sessions (shipping MCP to real users, agents in production, LLM evaluation…)",
    ],
    images: [
      { src: "/assets/events/wad-5.webp", alt: "Priyanka on stage with the mic, MCing at WeAreDevelopers Conference India" },
      { src: "/assets/events/wad-1.webp", alt: "A speaker presenting 'SDD: Adoption Journey' on Stage 4" },
      { src: "/assets/events/wad-3.webp", alt: "Hadar Geva's talk on Stage 1, hosted by IBM" },
      { src: "/assets/events/wad-2.webp", alt: "A talk on going from demo to system on Stage 4" },
      { src: "/assets/events/wad-4.webp", alt: "A speaker presenting survey results on Stage 1" },
      { src: "/assets/events/wad-6.webp", alt: "With Thomas Dohmke at the Entire booth", pos: "center 25%" },
    ],
    links: [
      { label: "Day 1", href: "https://www.linkedin.com/feed/update/urn:li:activity:7532182683582652416/" },
      { label: "Day 2", href: "https://www.linkedin.com/feed/update/urn:li:activity:7533003374988996608/" },
      { label: "What I learned MCing", href: "https://www.linkedin.com/feed/update/urn:li:activity:7534085757213487104/" },
      { label: "Opening", href: "https://www.linkedin.com/feed/update/urn:li:activity:7532172253820788736/" },
      { label: "Meeting Thomas Dohmke", href: "https://www.linkedin.com/feed/update/urn:li:activity:7535660472142901248/" },
    ],
  },
  {
    type: "hosting",
    date: "2026-02",
    title: "What the Fork: second edition",
    home: true,
    event: "Marmeto",
    place: "Marmeto, Bengaluru",
    role: "Organiser",
    text: "The second edition of the community I help run: honest, no-BS conversations about the messy reality of engineering at scale. Saurabh Mahawar and Mayank Raj shared real failures and trade-offs from the trenches.",
    images: [
      { src: "/assets/events/wtf2-1.webp", alt: "Group photo of attendees at the second What the Fork" },
      { src: "/assets/events/wtf2-3.webp", alt: "Attendees holding up voting cards during a discussion" },
      { src: "/assets/events/wtf2-4.webp", alt: "A speaker taking questions from the room", pos: "center 25%" },
      { src: "/assets/events/wtf2-2.webp", alt: "A speaker presenting at Marmeto's office" },
    ],
    links: [{ label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7425943741317853184/" }],
  },
  {
    type: "hosting",
    date: "2025-12",
    title: "What the Fork: Engineering at Scale",
    event: "Marmeto",
    place: "Bengaluru",
    role: "Organiser",
    text: "Organised the first What the Fork, where real engineering challenges met honest conversations. Lakshit Pant and Manjunath Janardhan shared their experience and deep technical insights.",
    images: [
      { src: "/assets/events/wtf1-1.webp", alt: "Group photo of attendees at the first What the Fork" },
      { src: "/assets/events/wtf1-3.webp", alt: "The audience during a session" },
      { src: "/assets/events/wtf1-4.webp", alt: "What the Fork banner: engineers, ideas, chaos, clarity", pos: "center 30%" },
      { src: "/assets/events/wtf1-2.webp", alt: "A table of What the Fork stickers and badges" },
    ],
    links: [{ label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7408829606046289920/" }],
  },

  /* ---------------- Attending ---------------- */
  {
    type: "attending",
    date: "2026-02",
    title: "Aikyam by Marmeto",
    event: "Marmeto",
    place: "Bengaluru",
    text: "A step outside tech-only spaces: a cross-functional meetup that reminded me why conversations beyond engineering matter.",
    images: [
      { src: "/assets/events/aikyam-1.webp", alt: "Group photo at an evening meetup under string lights" },
    ],
    links: [{ label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7424651669029670914/" }],
  },
  {
    type: "attending",
    date: "2025-07-23",
    title: "Google I/O Connect Bangalore",
    event: "Google",
    place: "Bengaluru",
    text: "A day of Google Cloud updates and AI Stage sessions: what's new with Gemma, speeding up dev work with the Gemini API, and prototyping in Google AI Studio.",
    images: [
      { src: "/assets/events/io-1.webp", alt: "With a friend in front of the I/O Connect India sign", pos: "center 30%" },
      { src: "/assets/events/io-3.webp", alt: "Group photo with friends at Google I/O Connect India" },
      { src: "/assets/events/io-2.webp", alt: "In front of the I/O Connect India installation", pos: "center 40%" },
    ],
    links: [{ label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7354128353819324416/" }],
  },
  {
    type: "attending",
    date: "2025-04",
    title: "Kubernetes Bangalore (K8sBLR): Cloud Native Platforms",
    event: "K8sBLR",
    place: "Bengaluru",
    text: "Kubernetes, MLOps, pipelines as code, AI/ML on containers, and the environmental impact of AI.",
    images: [
      { src: "/assets/events/k8s-2.webp", alt: "A talk at the K8sBLR Cloud Native Platforms meetup" },
      { src: "/assets/events/k8s-1.webp", alt: "Red Hat sign at the meetup venue" },
      { src: "/assets/events/k8s-3.webp", alt: "kube-burner stickers on a table" },
    ],
    links: [{ label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7322077717930147840/" }],
  },
  {
    type: "attending",
    date: "2025-04",
    title: "DevRelJam BLR",
    home: true,
    event: "DevRelJam",
    place: "Microsoft Research, Bengaluru",
    text: "A meetup of community leaders, contributors and developers at the Microsoft Research office.",
    images: [
      { src: "/assets/events/devreljam-3.webp", alt: "Group photo of attendees at DevRelJam Bengaluru" },
      { src: "/assets/events/devreljam-2.webp", alt: "Collage of talks and a panel at DevRelJam" },
      { src: "/assets/events/devreljam-1.webp", alt: "DevRelJam Bengaluru poster, 22 April 2025" },
      { src: "/assets/events/devreljam-4.webp", alt: "Stickers and swag from the meetup" },
    ],
    links: [{ label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7320623701522087936/" }],
  },
  {
    type: "attending",
    date: "2025-03",
    title: "Civo & Kunal Kushwaha Bangalore Meetup",
    event: "Civo",
    place: "Bengaluru",
    text: "A fireside chat with Mark Boost and Kunal Kushwaha on cloud adoption, and a talk on how cloud-native microservices make teams more resilient.",
    images: [
      { src: "/assets/events/civo-1.webp", alt: "Fireside chat on stage at the Civo meetup" },
      { src: "/assets/events/civo-2.webp", alt: "Selfie with friends at the meetup" },
      { src: "/assets/events/civo-3.webp", alt: "A packed room at the Civo meetup", pos: "center 40%" },
    ],
    links: [{ label: "Post", href: "https://www.linkedin.com/feed/update/urn:li:activity:7302862921838014464/" }],
  },
  {
    type: "attending",
    date: "2024-09",
    title: "Impromptu tech session",
    event: "Community meetup",
    place: "Bengaluru",
    text: "An unplanned evening of talks and conversations with developers from the community.",
    images: [{ src: "/assets/community-07.webp", alt: "Developers chatting at an informal meetup" }],
    links: [{ label: "Post on X", href: "https://x.com/lassiecoder/status/1836049315778678872" }],
  },
  {
    type: "attending",
    date: "2024-08",
    title: "ServerlessDays Bengaluru",
    event: "ServerlessDays",
    place: "Bengaluru",
    text: "A full day of serverless talks with the OG crew, and time with the speakers afterwards.",
    images: [
      { src: "/assets/community-08.webp", alt: "Group selfie with friends at ServerlessDays Bengaluru" },
      { src: "/assets/community-03.webp", alt: "Talks on stage at ServerlessDays Bengaluru" },
      { src: "/assets/community-05.webp", alt: "With speakers at ServerlessDays Bengaluru", pos: "center 25%" },
      { src: "/assets/community-12.webp", alt: "ServerlessDays Bengaluru 2024 banner" },
    ],
    links: [
      { label: "Post", href: "https://www.linkedin.com/posts/priyanka-s-b79401142_serverlessdays-bangalore-techcommunity-activity-7235735531211345920-RoQg" },
      { label: "Wrap-up", href: "https://www.linkedin.com/posts/priyanka-s-b79401142_thats-a-wrap-for-serverlessdays-bengaluru-activity-7235948907954892802-3tpT" },
      { label: "On X", href: "https://x.com/lassiecoder/status/1829883911675183349" },
    ],
  },
  {
    type: "attending",
    date: "2024-08",
    title: "GitTogether Bengaluru",
    event: "GitHub",
    place: "Bengaluru",
    text: "GitHub's community meetup for open source developers in the city.",
    images: [{ src: "/assets/community-09.webp", alt: "Group photo at GitTogether Bengaluru" }],
    links: [{ label: "Post", href: "https://www.linkedin.com/posts/priyanka-s-b79401142_gittogether-gittogetherbengaluru-opensource-activity-7233815879728123904-XVV9" }],
  },
  {
    type: "attending",
    date: "2024-08",
    title: "The Platform Meetup",
    event: "Kubernetes & DevOps community",
    place: "Bengaluru",
    text: "An evening of Kubernetes and platform engineering talks.",
    images: [{ src: "/assets/community-13.webp", alt: "Polaroid-style photo from Loft Labs on a meetup t-shirt" }],
    links: [{ label: "Post on X", href: "https://x.com/lassiecoder/status/1823067516165308606" }],
  },
  {
    type: "attending",
    date: "2024-07",
    title: "GitTogether Bengaluru",
    event: "Open source community meetup",
    place: "Bengaluru",
    text: "Another GitTogether with the open source community.",
    images: [{ src: "/assets/community-14.webp", alt: "Group photo at a GitTogether meetup" }],
    links: [{ label: "Post", href: "https://www.linkedin.com/posts/priyanka-s-b79401142_gittogether-opensource-techcommunity-activity-7215039647247159296-g6qD" }],
  },
  {
    type: "attending",
    date: "2024-06",
    title: "GitHub Constellation",
    event: "GitHub",
    place: "Bengaluru",
    text: "GitHub's developer conference, in a packed hall.",
    images: [{ src: "/assets/community-06.webp", alt: "Selfie in front of a packed GitHub Constellation hall" }],
    links: [{ label: "Post", href: "https://www.linkedin.com/posts/priyanka-s-b79401142_githubconstellation-oss-developercommunity-activity-7206725289031196673-8D-l" }],
  },
  {
    type: "attending",
    date: "2024-06",
    title: "Elevate Conference & Career Fair",
    event: "Girl Geek X",
    place: "Virtual",
    text: "Girl Geek X's virtual conference and career fair for women in tech.",
    images: [{ src: "/assets/community-11.webp", alt: "Elevate virtual conference streaming on a monitor" }],
    links: [{ label: "Post", href: "https://www.linkedin.com/posts/priyanka-s-b79401142_elevatevirtualconference-girlgeekx-networking-activity-7204481662913544193-aFAM" }],
  },
  {
    type: "attending",
    date: "2024-02",
    title: "Favs from the meetup",
    event: "Community meetup",
    place: "Bengaluru",
    text: "Catching up with friends from the community after the sessions.",
    images: [{ src: "/assets/community-10.webp", alt: "Selfie with friends outside the venue after the meetup" }],
    links: [{ label: "Shared by Aditya Oberai", href: "https://x.com/adityaoberai1/status/1763221813625331791" }],
  },
  {
    type: "attending",
    date: "2024-02",
    title: "Keploy GitTogether",
    event: "Keploy",
    place: "Google, Bengaluru",
    text: "Keploy's open source meetup, hosted at Google's Bengaluru office.",
    images: [{ src: "/assets/community-02.webp", alt: "Google guest badge for the Keploy GitTogether", pos: "center 35%" }],
    links: [{ label: "Post", href: "https://www.linkedin.com/posts/priyanka-s-b79401142_keploy-gittogether-opensourcecommunity-activity-7169236453577646080-YoXh" }],
  },
];
