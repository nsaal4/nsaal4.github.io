export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  credential: string;
  institution: string;
}

export interface FocusArea {
  title: string;
  summary: string;
}

export interface CertificationItem {
  date: string;
  name: string;
  issuer: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const site = {
  title: "Nour Abeid",
  author: "Nour Abeid",
  handle: "nsaal4",
  role: "ICT Officer",
  location: "Dar es Salaam, Tanzania",
  description:
    "Nour Abeid is an ICT Officer in Dar es Salaam, Tanzania, working with Elastic Stack, Apache Kafka, Python, and data science.",
  url: "https://nsaal4.github.io",
  ogImage: "/og-image.png",
  email: "nourabeid04@gmail.com",
};

export const introParagraphs: string[] = [
  "I work as an ICT Officer at the Tanzania Revenue Authority in Dar es Salaam. Most of my time goes into Elastic Stack, Apache Kafka, Python, and data science.",
  "I studied Computer Science at the University of Dar es Salaam after doing Physics, Chemistry, and Mathematics in high school. I enjoy working with large datasets, event streaming, and practical tools that turn raw data into clear answers.",
];

export const experience: ExperienceItem[] = [
  {
    period: "2022 to Present",
    role: "ICT Officer",
    organization: "Tanzania Revenue Authority (TRA)",
    location: "Dar es Salaam",
    summary:
      "Working on data systems, event streaming, search infrastructure, and internal analytics tools.",
  },
];

export const focusAreas: FocusArea[] = [
  {
    title: "Elastic Stack (ELK)",
    summary:
      "Indexing, searching, and exploring large operational and log datasets.",
  },
  {
    title: "Apache Kafka",
    summary:
      "Building dependable event streams and data pipelines between services.",
  },
  {
    title: "Data Science",
    summary:
      "Analyzing data and building practical machine learning workflows with Python and Oracle Cloud.",
  },
];

export const education: EducationItem[] = [
  {
    period: "2017 to 2020",
    credential: "BSc in Computer Science",
    institution: "University of Dar es Salaam (UDSM)",
  },
  {
    period: "2013 to 2015",
    credential: "Advanced Level (PCM)",
    institution: "Tusiime High School",
  },
];

export const certifications: CertificationItem[] = [
  {
    date: "Oct 2025",
    name: "OCI 2025 Certified Data Science Professional",
    issuer: "Oracle",
  },
  {
    date: "Oct 2025",
    name: "OCI 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
  },
  {
    date: "Oct 2025",
    name: "OCI 2025 Certified Foundations Associate",
    issuer: "Oracle",
  },
  {
    date: "Dec 2021",
    name: "HCIA Big Data Course",
    issuer: "Huawei",
  },
  {
    date: "Sep 2021",
    name: "Big Data Analytics Course",
    issuer: "ICT Commission Tanzania",
  },
  {
    date: "Sep 2019",
    name: "Machine Learning Course",
    issuer: "dLab Tanzania",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Data and streaming",
    items: [
      "Elastic Stack (ELK)",
      "Apache Kafka",
      "Big Data Analytics",
      "Machine Learning",
      "Oracle Cloud (OCI)",
    ],
  },
  {
    label: "Code and systems",
    items: ["Python", "T-SQL", "NoSQL", "Linux"],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nourabeid",
    handle: "in/nourabeid",
  },
  {
    label: "GitHub",
    href: "https://github.com/nsaal4",
    handle: "@nsaal4",
  },
];
