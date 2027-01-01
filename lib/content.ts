/**
 * All page copy and media in one place.
 *
 * Media lives in /public/media (web-sized copies of the originals in
 * /public/assets). To add new work, put the file in /public/media and add
 * an entry below.
 */

export type Media =
  | { type: "image"; src: string }
  | { type: "video"; src: string; small: string; hd: string; poster: string };

export const site = {
  name: "TC Studio",
  description:
    "AI content that stops the scroll. Join the waitlist for my AI content class, or work with me on ads, carousels, designs and films for your brand.",
};

/** The waitlist is the WhatsApp community. */
export const waitlist = {
  url: "https://chat.whatsapp.com/JSomf67mTo6AK81cUjDBwB",
};

/** Where the "Start a project" buttons go. Replace with your WhatsApp number. */
export const hire = {
  url: "https://wa.me/2340000000000", // placeholder: put your number after wa.me/
};

/** About me. Told as a short story: who I was, what changed, where I am now, why it matters to you. */
export const about = {
  name: "Treasure Onyenze",
  firstName: "Treasure",
  role: "Software engineer and AI creator",
  photo: "/media/treasure.webp",
  bio: [
    "I've been a software engineer for four years. I build websites and apps, which means my job is taking something complicated and making it simple to use.",
    "When generative AI arrived, I didn't watch from the side. I started exploring it: prompts, AI models, photos, video, design, one tool after another, until the results stopped looking like AI and started looking like real work.",
    "Everything on this page came out of that. Today I make ads, carousels, photoshoots and films with AI for brands.",
    "Now I'm turning it into a class, taught the way an engineer would teach it: clear steps, no fluff, no guessing. And because I build websites for a living, I'll also teach you how to build a professional portfolio website using AI.",
  ],
};

const video = (name: string): Media => ({
  type: "video",
  src: `/media/${name}.mp4`,
  small: `/media/${name}-sm.mp4`,
  hd: `/media/${name}-hd.mp4`,
  poster: `/media/${name}-poster.webp`,
});
const image = (name: string): Media => ({ type: "image", src: `/media/${name}.webp` });

export const media = {
  ugc: video("ugc-vendor-ad"),
  gummies: video("ugc-gummies"),
  fashion: video("fashion-city-walk"),
  motion: video("motion-app-launch"),
  carousel: [1, 2, 3, 4, 5].map((n) => image(`kovra-carousel-${n}`)),
  d3k2: image("kovra-d3k2"),
  magnesium: image("kovra-magnesium"),
  omega3: image("kovra-omega3"),
  skincare: image("skincare-grid"),
  editPodcast: video("edit-podcast"),
  editTalkingHead: video("edit-talking-head"),
  aiPodcast: video("ai-podcast-dollar-skills"),
  site: image("site-preview"),
  shoots: ["shoot-graduation-1", "shoot-graduation-2", "shoot-headshot", "shoot-editorial"].map(image),
};

/** The strip of work that scrolls on its own. */
export const work = [
  { title: "Food vendor app ad", media: media.ugc },
  { title: "Your daily reset", media: media.carousel[0] },
  { title: "Blue suit, city walk", media: media.fashion },
  { title: "Graduation shoot", media: media.shoots[0] },
  { title: "Sun out, routine on", media: media.d3k2 },
  { title: "Delivery app launch", media: media.motion },
  { title: "AI podcast host", media: media.aiPodcast },
  { title: "Skincare ad set", media: media.skincare },
  { title: "Studio headshot", media: media.shoots[2] },
  { title: "Your cool-down, covered", media: media.magnesium },
  { title: "Gummies UGC ad", media: media.gummies },
  { title: "Daily support, made simple", media: media.omega3 },
];

/** Raw-vs-edit videos for the video editing section. Add more here. */
export const edits = [
  { title: "Podcast clip", label: "Captions, motion graphics and b-roll", media: media.editPodcast },
  { title: "Talking-head tips", label: "Kinetic captions and pacing", media: media.editTalkingHead },
  { title: "Dollar skills podcast", label: "AI host, AI edit. Never filmed.", media: media.aiPodcast },
];

/** AI photoshoots section. Add more shoots here. */
export const photoshoots = [
  { title: "Graduation portrait", label: "Studio backdrop", media: media.shoots[0] },
  { title: "Graduation portrait", label: "Painted backdrop", media: media.shoots[1] },
  { title: "Corporate headshot", label: "Clean grey studio", media: media.shoots[2] },
  { title: "Editorial portrait", label: "Glass and reflection", media: media.shoots[3] },
];

/** What the class covers. Each lesson shows an example, or a drawn card ("art") where there is no example yet. */
export type LessonArt = "drama" | "agents" | "paid";
export const curriculum: { title: string; body: string; media?: Media; art?: LessonArt; bonus?: boolean }[] = [
  { title: "AI UGC and brand videos", body: "Creator-style ads that look shot on a phone, with nobody holding one.", media: media.ugc },
  { title: "Graphic design", body: "Carousels, flyers and social media posts with real layout, not AI clutter.", media: media.d3k2 },
  { title: "AI models and characters", body: "Design a person once and keep the same face in every shot.", media: media.gummies },
  { title: "Realistic AI photoshoots", body: "Fashion, product and portrait shoots. No studio, no photographer, no waiting for edits.", media: media.shoots[0] },
  { title: "Motion design and 3D", body: "Launch videos and moving type that make a product feel expensive.", media: media.motion },
  { title: "Micro dramas and short films", body: "Short episodes that stop exactly where people need the next one.", art: "drama" },
  { title: "Video editing and podcast clips", body: "Turn long, flat footage into clips people watch to the end.", media: media.editPodcast },
  { title: "Your AI twin and AI influencer", body: "Your face and voice, or a person who doesn't exist, posting without a camera.", media: media.aiPodcast },
  { title: "AI agents for productivity", body: "Claude, ChatGPT, Muse AI and more doing your research, scripts and planning.", art: "agents" },
  { title: "Getting paid", body: "What to charge, where the clients are, and how to land the first one.", art: "paid" },
  { title: "Your professional website", body: "How to build a professional portfolio website using AI, so clients see your work before they message you.", media: media.site, bonus: true },
];

/** "Where are you starting from?" Each answer ends in the right next step. */
export const paths: { tab: string; title: string; body: string; cta: "join" | "hire" }[] = [
  {
    tab: "I'm new to AI",
    title: "Good. You're starting clean.",
    body: "We begin at the very start: what to open, what to type, and why the result looks the way it does. If you can send a WhatsApp message, you can follow along.",
    cta: "join",
  },
  {
    tab: "I want to earn from this",
    title: "Then learn what brands pay for.",
    body: "UGC ads, carousels, product shoots, launch videos. It's the work I get paid to make, and it's exactly what I'll teach, along with how to price it and find your first client.",
    cta: "join",
  },
  {
    tab: "I don't want to be on camera",
    title: "You never have to be.",
    body: "Build an AI twin, design a character, or let the product carry the video. Your face stays off the internet unless you want it there.",
    cta: "join",
  },
  {
    tab: "I run a brand",
    title: "Then skip the class. I'll make it for you.",
    body: "Send me your product and how you want people to feel about it. I'll make the ads, carousels and shoots. No studio booking, no model fees, no reshoots.",
    cta: "hire",
  },
];

/** "Where does the money come from?" */
export const earn = [
  { title: "Content for brands", body: "Businesses need fresh ads every month, and most can't afford a shoot. You make them with AI." },
  { title: "Designs and carousels", body: "Small businesses post every week. Clean carousels and flyers are easy to sell once you can make them fast." },
  { title: "Your own page", body: "Grow an audience with micro dramas or an AI influencer, then earn from views, sponsors and your own products." },
  { title: "Faceless YouTube", body: "A channel that runs on scripts, AI voices and visuals, with you nowhere on screen." },
  { title: "Selling what you know", body: "Turn your skills into templates, guides or a class of your own." },
];

/** How hiring works. */
export const hireSteps = [
  "Message me on WhatsApp",
  "I send you ideas",
  "You get content ready to post",
];

/** What brands can hire you for. */
export const services = [
  { title: "UGC and video ads", body: "Talking-head ads and promos that feel real." },
  { title: "Carousels and slides", body: "Swipeable posts that explain and sell." },
  { title: "Graphic design and ad sets", body: "Posters, product ads and social graphics." },
  { title: "Realistic AI photoshoots", body: "Fashion, product and portrait shoots without the studio." },
  { title: "Video editing and podcast clips", body: "Raw footage turned into clips people watch to the end." },
  { title: "Motion design and launch videos", body: "Moving type, app promos and product launches." },
  { title: "Micro dramas and brand stories", body: "Short series that put your brand in the story." },
];

export const faqs = [
  {
    q: "When does the class start?",
    a: "Soon. The date goes to the WhatsApp group first, before I post it anywhere else.",
  },
  {
    q: "I've never used AI. Will I keep up?",
    a: "Yes. We start at the very beginning, and I explain every step in plain words. No skipping ahead.",
  },
  {
    q: "Do I have to show my face?",
    a: "No. You can build an AI twin, design a character, or let the product be the star.",
  },
  {
    q: "Is joining the waitlist free?",
    a: "Yes. It's a WhatsApp group. Join today, decide later, and leave any time with one tap.",
  },
  {
    q: "Can I work with you instead of learning?",
    a: "Of course. Tap “Start a project”, tell me about your brand and what you need, and I'll take it from there.",
  },
];
