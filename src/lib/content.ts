// Site content, taken from the current dramakids.com pages.
// Phone, email and address are not published on the current site, so they
// are left out until Drama Kids confirms them.

// Photos are HD versions of the dramakids.com originals, served from public/images.
const media = (path: string) => `/images/${path.split("/").pop()}`;

export const site = {
  name: "Drama Kids",
  legalName: "Drama Kids International, Inc.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dramakids.com",
  description:
    "After-school drama and acting classes for kids ages 4–18. Drama Kids builds confidence, creativity and public speaking skills in schools and communities across the U.S.",
  foundingDate: "1985",
  tagline: "We Set the Stage for Success®",
  franchiseUrl: "https://dramakidsfranchise.com/",
  logo: "/images/drama-kids-logo-light.svg",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/dramakids" },
    { label: "YouTube", href: "https://www.youtube.com/user/DramaKidsIntl" },
    { label: "X", href: "https://twitter.com/DramaKidsIntl" },
    { label: "Flickr", href: "https://www.flickr.com/photos/dramakids/" },
  ],
};

export const nav = [
  { label: "Our Story", href: "/our-story" },
  { label: "Programs", href: "/programs" },
  { label: "Camps", href: "/camps" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const images = {
  hero: media("2021/06/Group-of-Drama-Kids-students-making-a-circle.jpg"),
  line: media("2021/06/Line-of-young-Drama-Kids-students.jpg"),
  smiling: media("2021/06/Three-smiling-Drama-Kids-students.jpg"),
  circle: media("2021/06/Drama-Kids-sitting-in-a-circle.jpg"),
  story: media("2023/11/Our-story-corp-11-7.jpg"),
  laughing: media("2021/06/Drama-students-sitting-laughing.jpg"),
  highFive: media("2021/06/High-Five.jpg"),
  teaching: media("2021/06/Teaching-opportunities.jpg"),
  take2c: media("2023/11/Take-2-Carousel-new-3.jpg"),
  campsFront: media("2021/06/Camps-front.jpg"),
  wizard: media("2021/06/Wizard-front.jpg"),
};

export const skills = [
  {
    title: "Confidence",
    text: "Kids learn to stand tall, speak up and trust their own voice.",
  },
  {
    title: "Creative Thinking",
    text: "Improv and story building stretch imaginations every week.",
  },
  {
    title: "Public Speaking",
    text: "Projection, articulation and poise for the classroom and beyond.",
  },
  {
    title: "Self-Esteem",
    text: "Positive encouragement that meets every child where they are.",
  },
  {
    title: "Acting Abilities",
    text: "Voice, movement and character work from a proven curriculum.",
  },
  {
    title: "Leadership & Teamwork",
    text: "Whole-class plays teach kids to listen, share and lead.",
  },
];

export const stats = [
  { value: "1985", label: "Founded" },
  { value: "50,000+", label: "Students" },
  { value: "1,500+", label: "Locations worldwide" },
  { value: "4–18", label: "Ages we teach" },
];

export type Program = {
  slug: string;
  name: string;
  ages: string;
  summary: string;
  body: string[];
  highlights: string[];
  image: string;
  accent: "sun" | "coral" | "mint" | "sky";
};

export const programs: Program[] = [
  {
    slug: "kinderkids",
    name: "KinderKids",
    ages: "Ages 4–5",
    summary: "A playful first stage for our youngest performers.",
    body: [
      "KinderKids introduces drama through games, songs, movement and simple stories. Short, varied activities hold little attention spans and build early speaking and listening skills.",
      "Children learn to take turns, follow directions and share ideas with the group, all while having a lot of fun.",
    ],
    highlights: ["Movement & music games", "Early speech development", "Group storytelling"],
    image: media("2021/06/Three-smiling-Drama-Kids-students.jpg"),
    accent: "sun",
  },
  {
    slug: "lower-primary",
    name: "Lower Primary",
    ages: "Grades K–2",
    summary: "Speech, movement and whole-class plays for growing voices.",
    body: [
      "Lower Primary classes combine speech development, creative movement and a main lesson built around a whole-class play or scene.",
      "Students grow confidence in front of their peers and learn to project, articulate and express themselves clearly.",
    ],
    highlights: ["Speech & articulation", "Creative movement", "Whole-class plays"],
    image: media("2021/06/Line-of-young-Drama-Kids-students.jpg"),
    accent: "coral",
  },
  {
    slug: "upper-primary",
    name: "Upper Primary",
    ages: "Grades 3–5",
    summary: "Improv, scene work and characters that stretch imaginations.",
    body: [
      "Upper Primary builds on the basics with small-group improvisation, scene starters and character development.",
      "Students take on bigger roles, work together to shape scenes and practice speaking with poise.",
    ],
    highlights: ["Small-group improv", "Scene starters", "Character development"],
    image: media("2021/06/Upper-Primary.jpg"),
    accent: "mint",
  },
  {
    slug: "composite",
    name: "Composite Classes",
    ages: "Grades K–5",
    summary: "Mixed-age classes where younger and older kids learn together.",
    body: [
      "Composite classes bring elementary students of different ages into one group. Older students model and lead, younger students are inspired to stretch.",
      "Every lesson still follows the Drama Kids format of speech, movement and a main drama lesson.",
    ],
    highlights: ["Mixed-age groups", "Peer leadership", "Weekly new lessons"],
    image: media("2021/06/Drama-Kids-sitting-in-a-circle.jpg"),
    accent: "sky",
  },
  {
    slug: "acting-academy",
    name: "Acting Academy",
    ages: "Grades 6–12",
    summary: "Advanced drama training for middle and high schoolers.",
    body: [
      "Acting Academy takes teens deeper with vocal technique, dramatic movement, improvisation, script analysis, character development and physicality.",
      "Classes run the full school year, taught by specially trained teachers in a safe environment, and finish with an end-of-year showcase.",
    ],
    highlights: ["Script analysis", "Vocal technique", "End-of-year showcase"],
    image: media("2021/06/Acting-Academy-two-young-ladies.jpg"),
    accent: "coral",
  },
  {
    slug: "take-2",
    name: "Take 2 Performance",
    ages: "Enrolled students",
    summary: "Extra stage time for kids who want to perform even more.",
    body: [
      "Take 2 is a performance done Drama Kids style. We focus on building confidence, not on the shows. No pressure, no singing or dancing experience required, and everyone gets a part.",
      "Take 2 is an add-on class for students already enrolled in Drama Kids who want more performance experience.",
    ],
    highlights: ["Everyone gets a part", "No experience needed", "Real stage productions"],
    image: media("2021/06/Take-2-11-7.jpg"),
    accent: "sun",
  },
];

export const classFormats = [
  {
    title: "In-School",
    text: "Conveniently held at your child's school, right after the bell.",
    image: media("2021/06/In-school-front-7-6.jpg"),
  },
  {
    title: "Community",
    text: "Held at public locations near you where anyone can attend.",
    image: media("2021/06/Community-front-7-15.jpg"),
  },
  {
    title: "Take 2",
    text: "For children who want additional opportunities to perform on stage.",
    image: media("2021/06/Wizard-front.jpg"),
  },
  {
    title: "Camps",
    text: "Make summer and holidays more exciting with camps and events.",
    image: media("2021/06/Camps-front.jpg"),
  },
];

export const camps = [
  {
    name: "Actor's Workshop",
    text: "Themed one- or two-week camps packed with games, improv and scene work.",
    image: media("2021/06/Camps-11-5-1.jpg"),
  },
  {
    name: "Performance Academy",
    text: "Campers rehearse and stage a full musical production by the end of camp.",
    image: media("2021/06/Camps-11-5-2.jpg"),
  },
];

export type Testimonial = { quote: string; name: string; role: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "Drama Kids has done so much for my child's self-esteem and confidence, along with projection, articulation and focus.",
    name: "Kim D.",
    role: "Parent",
  },
  {
    quote:
      "It builds confidence, social interaction and language skills, and it strengthens memory and problem-solving too.",
    name: "Ali Pecukonis",
    role: "Teacher",
  },
  {
    quote: "The best after-school program we have tried. It has helped my child understand and handle emotions.",
    name: "Mandy Cassiano",
    role: "Parent",
  },
  {
    quote: "My daughter's confidence has grown so much. The instructors are what make the difference.",
    name: "Tina Hill",
    role: "Parent",
  },
  {
    quote: "I'd recommend Drama Kids to any family looking to build social and public confidence.",
    name: "Joe Reynolds",
    role: "High School Principal",
  },
  {
    quote: "My shy child took to the class right away.",
    name: "Lisa",
    role: "Parent",
  },
  {
    quote: "Drama Kids is awesome. I love it. I learned so much.",
    name: "Maneet",
    role: "Student",
  },
  {
    quote: "The program unleashed many hidden talents.",
    name: "Mirella",
    role: "Student",
  },
];

export const videoTestimonials = ["B-65gsN0tiQ", "Etv5QlIXPEw", "lmyVoldRhb4", "3Rbfm8IWowY"];

export const ageGroups = [
  {
    ages: "4–5",
    label: "years old",
    program: "KinderKids",
    slug: "kinderkids",
    color: "bg-sun",
  },
  {
    ages: "6–8",
    label: "years old",
    program: "Lower Primary",
    slug: "lower-primary",
    color: "bg-coral",
  },
  {
    ages: "9–11",
    label: "years old",
    program: "Upper Primary",
    slug: "upper-primary",
    color: "bg-mint",
  },
  {
    ages: "12–17",
    label: "years old",
    program: "Acting Academy",
    slug: "acting-academy",
    color: "bg-sky",
  },
];

export type Faq = { question: string; answer: string };

export const programFaqs: Faq[] = [
  {
    question: "What ages does Drama Kids teach?",
    answer:
      "Ages 4 to 18. KinderKids is for ages 4–5, Lower Primary for grades K–2, Upper Primary for grades 3–5 and Acting Academy for grades 6–12.",
  },
  {
    question: "How long is each drama class?",
    answer: "Every class is one hour, once a week, after school, with 4–6 activities that change every week.",
  },
  {
    question: "Where are classes held?",
    answer:
      "In-school classes run at your child's school right after the bell. Community classes run at public locations near you where anyone can attend.",
  },
  {
    question: "Does my child need acting experience?",
    answer:
      "No. There are no auditions and everyone gets a part. Positive encouragement meets every child where they are, whether they are shy or outgoing.",
  },
  {
    question: "Can we join in the middle of the year?",
    answer: "Yes. New lessons start every week, so families can enroll any time during the school year.",
  },
  {
    question: "Do students perform?",
    answer:
      "Every class ends with kids sharing their work. Acting Academy finishes with an end-of-year showcase, and Take 2 is an add-on class for students who want real stage productions.",
  },
];

export const campFaqs: Faq[] = [
  {
    question: "How long are Drama Kids camps?",
    answer: "Camps run for one or two weeks, on half-day or full-day schedules.",
  },
  {
    question: "What is the difference between the two camps?",
    answer:
      "Actor's Workshop is packed with games, improv and scene work. In Performance Academy, campers rehearse and stage a full musical production by the end of camp.",
  },
  {
    question: "When and where do camps run?",
    answer:
      "Camps run during summer and school holidays. Dates and availability vary by location, so check with your local Drama Kids.",
  },
];

export const skillCards = [
  {
    title: "Build confidence",
    text: "Positive encouragement helps shy and outgoing kids alike stand tall and speak up.",
    image: images.highFive,
  },
  {
    title: "Learn through play",
    text: "Games, improv and stories make every skill feel like fun, not homework.",
    image: images.hero,
  },
  {
    title: "Everyone gets a part",
    text: "No auditions and no pressure. Every child has a moment in the spotlight.",
    image: images.take2c,
  },
  {
    title: "Grow together",
    text: "Whole-class plays teach kids to listen, share ideas and lead as a team.",
    image: images.line,
  },
];

export const features = [
  { title: "Speech & voice", text: "Projection, articulation and expression." },
  { title: "Creative movement", text: "Using the body to tell a story." },
  {
    title: "Improvisation",
    text: "Quick thinking and scene starters in small groups.",
  },
  {
    title: "Plays & showcases",
    text: "Whole-class plays and end-of-year performances.",
  },
];

export const classTimeline = [
  {
    time: "0 min",
    title: "Arrival & warm-up",
    text: "Name games and energy to get started.",
  },
  {
    time: "10 min",
    title: "Speech",
    text: "Voice and articulation exercises.",
  },
  { time: "20 min", title: "Movement", text: "Creative movement and mime." },
  {
    time: "30 min",
    title: "Main lesson",
    text: "Whole-class play or scene work.",
  },
  { time: "50 min", title: "Improv", text: "Small groups invent a scene." },
  {
    time: "60 min",
    title: "Curtain call",
    text: "Share, applaud and head home.",
  },
];
