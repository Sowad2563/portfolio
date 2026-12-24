// PERSONALIZE HERE: replace these sample values with your own biodata.
const profile = {
  name: "Sowad Ahmed",
  initials: "SA",
  role: "Retired Bangladesh Army Corps of Signals officer",
  summary: "A disciplined and adaptable professional with experience in administration, IT management, military communications, and technical operations.",
  email: "swdmil682@gmail.com",
  bio: [
    ["Full name", "Sowad Ahmed"], ["Date of birth", "19 November 1997"], ["Nationality", "Bangladeshi"],
    ["Location", "Dhaka, Bangladesh"], ["Phone", "+8801769510682"], ["Languages", "Bangla (Native)\nEnglish (Bilingual Proficiency)\nArabic (Elementary)"],
  ],
  education: [
    { period: "2017 - 2023", title: "Bachelor of Science in Computer Science & Engineering", place: "Bangladesh University of Professionals · CGPA 3.56 / 4.00", mark: "BUP", image: "assets/bup-campus.png", imageAlt: "Bangladesh University of Professionals academic building" },
    { period: "2015 - 2017", title: "Higher Secondary Certificate (HSC)", place: "Jhenidah Cadet College · GPA 5.00 / 5.00", mark: "JCC", image: "assets/jcc-campus.png", imageAlt: "Jhenidah Cadet College campus" },
    { period: "2013 - 2015", title: "Secondary School Certificate (SSC)", place: "Jhenidah Cadet College · GPA 5.00 / 5.00", mark: "JCC", image: "assets/jcc-campus.png", imageAlt: "Jhenidah Cadet College campus" },
  ],
  employment: [
    { period: "18 Jun 2020 - 09 Aug 2026", title: "Captain, Bangladesh Army", organization: "4 Signal Battalion\n3 Signal Battalion", logo: "https://ispr.gov.bd/wp-content/uploads/2024/08/Army-logo-1-3.jpg", logoAlt: "Bangladesh Army emblem", duties: ["Led teams in administrative, communication, and IT operations.", "Managed data servers, networks, and CCTV operations.", "Conducted army-level video teleconferences.", "Coordinated with civil administration during national elections and internal security duties."] },
    { period: "07 Nov 2024 - 07 Jan 2026", title: "Communication Officer", organization: "President Guard Regiment (PGR)", logo: "assets/pgr-insignia.webp", logoAlt: "President Guard Regiment insignia", duties: ["Planned and executed communications for VIP security.", "Supported residential and workplace security for state VIPs.", "Ran internal CCTV servers, network, and IT operations.", "Coordinated with BTCL, PWD, SSF, and other organizations for VIP security operations in and outside Dhaka."] },
  ],
  training: { title: "AWGC (Army War Game Center) - Simulation and Database Operations", description: "Learned the algorithm and workflow of French simulation software Sword developed by Masa, and contributed to the development of indigenous war game center software." },
  courses: ["Signal Officers Basic Course", "Officers Weapon Course", "Basic Commando Course", "Special Guard and Tactical Support Training", "Certified Data Center Professional (CDCP)", "CompTIA A+ (Hardware and Basic Networking)"],
  goal: "I bring proven leadership, technical operations experience, and a disciplined approach to solving complex problems and achieving organizational objectives.",
  skillGroups: [
    { title: "Programming", skills: ["C++", "Python", "Java", "JavaScript", "SQL"] },
    { title: "IT & Systems", skills: ["IT & Networking", "Server Management", "Security Analysis", "CCTV Operations"] },
    { title: "Leadership & Management", skills: ["Leadership", "Communication", "Team Coordination", "General Administration"] },
    { title: "Tools & Creative", skills: ["Microsoft Office", "Google Workspace", "Visual Studio", "Adobe Illustrator", "Canva", "Procreate"] },
  ],
  socials: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/sowad-ahmed-0038bb3a2/" }, { label: "GitHub", url: "https://github.com/Sowad2563" }],
};


document.title = `${profile.name} — Biodata Portfolio`;
document.querySelector("meta[name='description']").content = `Personal biodata portfolio for ${profile.name}.`;
document.querySelector("#logo-initials").textContent = profile.initials;
document.querySelector("#hero-role").textContent = profile.role;
