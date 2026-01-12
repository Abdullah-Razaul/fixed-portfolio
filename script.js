// ========= YOUR DATA (সব তথ্য এখানে দেয়া আছে) =========
const DATA = {
  name: "Md Razaul Karim Abdullah",
  role: "CSE Student | Competitive Programmer | Frontend Developer",
  tagline:
    "3rd-year CSE student at BAIUST. Solved 500+ problems across Codeforces and other OJs, participated in ICPC Dhaka Regional (2024, 2025), and build responsive frontend website using React and Tailwind.",
  status: "Seeking Internship (Software / Frontend / Problem Solving)",
  universityLine: "BAIUST (CSE), 3rd Year",

  email: "abdullahrezaul8998@gmail.com",
  phone: "+880 1639041372",
  profilePhotoUrl: "Md Razaul Karim Abdullah.jpg",

  resumeUrl: "resume.pdf",

  links: {
    codeforces: "https://codeforces.com/profile/Abdullah1008",
    github: "https://github.com/Abdullah-Razaul",
    linkedin: "https://www.linkedin.com/in/md-razaul-karim-abdullah-9565a9311/"
  },

  // ✅ Updated: achievements now support images
  achievements: [
    {
      title: "Solved 500+ Problems",
      desc: "Solved 500+ problems on Codeforces and other Online Judges.",
      image: "images/cp.webp"
    },
    {
      title: "BAIUST Hackathon 2023 Fall",
      desc: "2nd runner-up — BAIUST Hackathon (1st Year).",
      image: "images/hackathon-2023.jpeg"
    },
    {
      title: "ICPC Dhaka Regional 2024",
      desc: "Participant — ICPC Dhaka Regional 2024.",
      image: "images/icpc-2024.JPG"
    },
    {
      title: "BAIUST IUPC 2025 Spring",
      desc: "2nd runner-up - BAIUST IUPC",
      image: "images/iupc-2025-spring.JPG"
    },
    {
      title: "BAIUST IUPC 2025 Fall",
      desc: "2nd runner-up - BAIUST IUPC",
      image: "images/iupc-2025-fall.jpeg"
    },
    {
      title: "ICPC Dhaka Regional 2025",
      desc: "Participant — ICPC Dhaka Regional 2025.",
      image: "images/icpc-2025.jpeg"
    }
  ],

  about: [
    "I’m a 3rd-year BSc (CSE) student at BAIUST. My strongest area is Competitive Programming — I enjoy solving algorithmic problems and improving speed and accuracy.",
    "Alongside CP, I build modern frontend interfaces using HTML, CSS, JavaScript, Tailwind, and React. I focus on clean UI, responsiveness, and maintainable components.",
    "Hackathons are not my main focus, but I’ve won a BAIUST hackathon in my first year and I’m improving through project building."
  ],

  skills: {
    primary: [
      "Competitive Programming (CP)",
      "Data Structures & Algorithms",
      "C++ (for CP)",
      "JavaScript",
      "Problem Solving"
    ],
    tools: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "React",
      "Git & GitHub",
      "VS Code",
      "PHP",
      "Mysql"
    ]
  },

  services: [
    { title: "Competitive Programming", desc: "Strong problem-solving mindset with 500+ solved problems and contest experience." },
    { title: "Frontend Development", desc: "Responsive UI using HTML/CSS/JS, Tailwind, and React." },
    { title: "Team Contests", desc: "Experience in ICPC-style team contests and time-pressure problem solving." }
  ],

  projects: [
    {
      name: "Portfolio Website (This Site)",
      description:
        "A professional portfolio to present competitive programming achievements and frontend skills in one place.",
      tags: ["HTML", "CSS", "JavaScript"],
      metrics: ["Responsive", "Clean UI", "Fast"],
      links: { live: "", repo: "https://github.com/Abdullah-Razaul" }
    },
  ],

  experience: [
    {
      title: "Competitive Programmer (Student)",
      company: "BAIUST / Online Judges",
      start: "2023",
      end: "Present",
      location: "Bangladesh",
      summary:
        "Consistent CP practice with 500+ solved problems, university contest wins, and ICPC Dhaka Regional participation.",
      bullets: [
        "Solved 500+ problems on Codeforces and other Online Judges.",
        "Won/prized in multiple CP competitions at BAIUST.",
        "Participated in ICPC Dhaka Regional (2024, 2025).",
        "Strong passion for CP and continuous improvement."
      ]
    },
    {
      title: "Frontend Developer (Student)",
      company: "Personal / Academic Projects",
      start: "2024",
      end: "Present",
      location: "Bangladesh",
      summary:
        "Building responsive frontend projects with modern UI using React and Tailwind.",
      bullets: [
        "Comfortable with HTML, CSS, JavaScript.",
        "Using Tailwind and React for modern, reusable UI components.",
        "Using GitHub for version control and showcasing work."
      ]
    }
  ],

  education: [
    {
      school: "Bangladesh Army International University of Science and Technology (BAIUST)",
      degree: "BSc in Computer Science & Engineering (3rd Year)",
      start: "2023",
      end: "Present",
      notes: "Focus: Competitive Programming + Frontend Development."
    }
  ]
};

// ========= Helpers =========
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const safe = (s) => (s ?? "").toString();

// ========= Apply profile =========
function applyProfile() {
  $("#nameTop").textContent = DATA.name;
  $("#roleTop").textContent = DATA.role;
  $("#nameHero").textContent = DATA.name;
  $("#roleHero").textContent = DATA.role;
  $("#tagline").textContent = DATA.tagline;
  $("#statusText").textContent = DATA.status;
  $("#uniText").textContent = DATA.universityLine;

  $("#emailText").textContent = DATA.email;
  $("#phoneText").textContent = DATA.phone;

  $("#emailLink").href = `mailto:${DATA.email}`;
  $("#phoneLink").href = `tel:${DATA.phone.replace(/\s+/g, "")}`;

  $("#contactEmailText").textContent = DATA.email;
  $("#contactPhoneText").textContent = DATA.phone;
  $("#contactEmailCard").href = `mailto:${DATA.email}`;
  $("#contactPhoneCard").href = `tel:${DATA.phone.replace(/\s+/g, "")}`;

  $("#profilePhoto").src = DATA.profilePhotoUrl;

  $("#cfLink").href = DATA.links.codeforces;
  $("#cfLink2").href = DATA.links.codeforces;

  $("#ghLink").href = DATA.links.github;
  $("#ghLink2").href = DATA.links.github;

  $("#liLink").href = DATA.links.linkedin || "#";

  $("#resumeBtn").href = DATA.resumeUrl;
  $("#resumeBtn2").href = DATA.resumeUrl;

  $("#year").textContent = new Date().getFullYear();
  $("#nameFoot").textContent = DATA.name;

  const firstLetter = (DATA.name || "A").trim()[0] || "A";
  $("#logoLetter").textContent = firstLetter.toUpperCase();
}

// ========= Achievements (with images) =========
function renderAchievements() {
  const box = $("#achievementsList");
  if (!box) return;

  // Supports object-based achievements with image/title/desc
  box.innerHTML = (DATA.achievements || []).map(a => {
    // Backward compatibility: if a is string
    if (typeof a === "string") {
      return `
        <div class="achievement-card">
          <div class="achievement-content">
            <div class="achievement-title">${safe(a)}</div>
          </div>
        </div>
      `;
    }

    return `
      <div class="achievement-card">
        ${a.image ? `
          <div class="achievement-img">
            <img src="${a.image}" alt="${safe(a.title)}">
          </div>
        ` : ""}

        <div class="achievement-content">
          <div class="achievement-title">${safe(a.title)}</div>
          ${a.desc ? `<div class="achievement-desc">${safe(a.desc)}</div>` : ""}
        </div>
      </div>
    `;
  }).join("");

  const aboutBox = $("#aboutBox");
  if (aboutBox) {
    aboutBox.innerHTML = (DATA.about || [])
      .map(p => `<p class="muted" style="margin:0 0 10px; color: rgba(255,255,255,0.78);">${safe(p)}</p>`)
      .join("");
  }
}

// ========= Skills =========
function renderSkills() {
  const wrapPrimary = $("#skillsPrimary");
  const wrapTools = $("#skillsTools");
  wrapPrimary.innerHTML = "";
  wrapTools.innerHTML = "";

  DATA.skills.primary.forEach(s => {
    const el = document.createElement("span");
    el.className = "pill";
    el.textContent = s;
    wrapPrimary.appendChild(el);
  });

  DATA.skills.tools.forEach(s => {
    const el = document.createElement("span");
    el.className = "pill";
    el.textContent = s;
    wrapTools.appendChild(el);
  });
}

// ========= Services =========
function renderServices() {
  const g = $("#servicesGrid");
  g.innerHTML = "";
  DATA.services.forEach(s => {
    const c = document.createElement("div");
    c.className = "card pad";
    c.innerHTML = `<h3 class="h3">${safe(s.title)}</h3>
                   <p class="muted" style="margin:0;">${safe(s.desc)}</p>`;
    g.appendChild(c);
  });
}

// ========= Projects =========
function projectCard(p) {
  const live = p.links?.live
    ? `<a class="btn" href="${p.links.live}" target="_blank" rel="noreferrer">Live ↗</a>`
    : "";
  const repo = p.links?.repo
    ? `<a class="btn primary" href="${p.links.repo}" target="_blank" rel="noreferrer">Code ↗</a>`
    : "";

  const tags = (p.tags || []).map(t => `<span class="tag">${t}</span>`).join("");
  const metrics = (p.metrics || []).length
    ? `<div class="metrics">${p.metrics.map(m => `<span class="metric">${m}</span>`).join("")}</div>`
    : "";

  return `
    <div class="card project">
      <div class="project-top">
        <div>
          <h3 class="project-title">${safe(p.name)}</h3>
          <p class="project-desc">${safe(p.description)}</p>
        </div>
        <div class="project-actions">${live}${repo}</div>
      </div>

      <div class="tags">${tags}</div>
      ${metrics}

      <div class="project-footer">
        Tip: Add screenshot + short case study for stronger impact.
      </div>
    </div>
  `;
}

function renderProjects(list) {
  const root = $("#tab-projects");
  root.innerHTML = "";
  if (!list.length) {
    root.innerHTML = `<div class="card pad" style="grid-column: 1 / -1;">No matches. Try a different keyword.</div>`;
    return;
  }
  list.forEach(p => root.insertAdjacentHTML("beforeend", projectCard(p)));
}

// ========= Experience =========
function renderExperience() {
  const tab = $("#tab-experience");
  tab.innerHTML = "";

  DATA.experience.forEach(e => {
    const html = `
      <div class="card pad">
        <div style="display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; align-items:flex-start;">
          <div>
            <div class="bold">${safe(e.title)} · ${safe(e.company)}</div>
            <div class="muted" style="margin-top:6px;">${safe(e.summary)}</div>
          </div>
          <div style="font-weight:800; color: rgba(255,255,255,0.80);">
            ${safe(e.start)} – ${safe(e.end)}
            <div class="muted small" style="margin-top:2px;">${safe(e.location)}</div>
          </div>
        </div>

        <ul class="bullets">
          ${(e.bullets || []).map(b => `<li>${safe(b)}</li>`).join("")}
        </ul>
      </div>
    `;
    tab.insertAdjacentHTML("beforeend", html);
  });
}

// ========= Education =========
function renderEducation() {
  const list = $("#educationList");
  list.innerHTML = "";
  DATA.education.forEach(ed => {
    const html = `
      <div class="card pad">
        <div style="display:flex; gap:12px; align-items:flex-start;">
          <div class="iconbox">🎓</div>
          <div>
            <div class="bold">${safe(ed.school)}</div>
            <div style="font-weight:850; margin-top:2px;">${safe(ed.degree)}</div>
            <div class="muted" style="margin-top:4px;">${safe(ed.start)} – ${safe(ed.end)}</div>
            ${ed.notes ? `<div style="margin-top:10px; color: rgba(255,255,255,0.78);">${safe(ed.notes)}</div>` : ""}
          </div>
        </div>
      </div>
    `;
    list.insertAdjacentHTML("beforeend", html);
  });
}

// ========= Tabs =========
function initTabs() {
  const tabs = $$(".tab");
  const panels = {
    projects: $("#tab-projects"),
    experience: $("#tab-experience"),
  };

  function setTab(name) {
    tabs.forEach(t => t.classList.toggle("active", t.dataset.tab === name));
    Object.entries(panels).forEach(([k, el]) => {
      el.style.display = (k === name) ? "grid" : "none";
    });
    $(".search").style.display = (name === "projects") ? "block" : "none";
  }

  tabs.forEach(t => t.addEventListener("click", () => setTab(t.dataset.tab)));
  setTab("projects");
}

// ========= Search =========
function initSearch() {
  const input = $("#projectSearch");
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) return renderProjects(DATA.projects);
    const filtered = DATA.projects.filter(p => {
      const hay = [p.name, p.description, ...(p.tags || [])].join(" ").toLowerCase();
      return hay.includes(q);
    });
    renderProjects(filtered);
  });
}

// ========= Contact form (mailto) =========
function initContactForm(){
  const form = document.getElementById("contactForm");
  const hint = document.getElementById("formHint");
  if (!form) return;

  hint.textContent = `This will open your email app to send a message to ${DATA.email}.`;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    const name = (fd.get("name") || "").toString().trim();
    const fromEmail = (fd.get("fromEmail") || "").toString().trim();
    const subjectRaw = (fd.get("subject") || "").toString().trim();
    const message = (fd.get("message") || "").toString().trim();

    const subject = subjectRaw || `Portfolio Inquiry from ${name || "Someone"}`;

    const body = [
      `Name: ${name}`,
      `Email: ${fromEmail}`,
      ``,
      message
    ].join("\n");

    const mailto = `mailto:${encodeURIComponent(DATA.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
}


// ========= Mobile menu =========
function initMobileMenu() {
  const btn = $("#menuBtn");
  const menu = $("#mobileMenu");

  btn.addEventListener("click", () => {
    const isOpen = menu.style.display !== "none";
    menu.style.display = isOpen ? "none" : "block";
    btn.setAttribute("aria-expanded", String(!isOpen));
  });

  $$("#mobileMenu a").forEach(a => a.addEventListener("click", () => {
    menu.style.display = "none";
    btn.setAttribute("aria-expanded", "false");
  }));
}

// ========= Reveal animation =========
function initReveal() {
  const els = $$(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) en.target.classList.add("in");
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

// ========= Boot =========
applyProfile();
renderAchievements();
renderSkills();
renderServices();
renderProjects(DATA.projects);
renderExperience();
renderEducation();
initTabs();
initSearch();
initContactForm();
initMobileMenu();
initReveal();
