(() => {
  "use strict";

  const d = SITE_DATA;

  /* ------------------------------------------------------------
     ICONS — small inline SVG set, keyed by name
  ------------------------------------------------------------ */
  const ICONS = {
    automation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M6.5 10v5.5a2 2 0 0 0 2 2H14M17.5 14V8.5a2 2 0 0 0-2-2H10"/></svg>',
    api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h4M16 12h4M8 12a4 4 0 0 1 4-4M12 16a4 4 0 0 0 4-4"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="12" r="2"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg>',
    pipeline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M5 8v4a2 2 0 0 0 2 2h4M13 14h4a2 2 0 0 0 2-2v-2"/><circle cx="16" cy="8" r="2"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5"/><path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.98 5.24.98 11.5c0 4.98 3.23 9.2 7.71 10.69.56.1.77-.24.77-.54 0-.27-.01-1.16-.02-2.11-3.14.68-3.8-1.34-3.8-1.34-.51-1.31-1.25-1.66-1.25-1.66-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.51-.29-5.15-1.26-5.15-5.6 0-1.24.44-2.25 1.16-3.04-.12-.29-.5-1.45.11-3.02 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.57.23 2.73.11 3.02.72.79 1.16 1.8 1.16 3.04 0 4.35-2.64 5.31-5.16 5.59.4.35.76 1.04.76 2.1 0 1.51-.01 2.73-.01 3.11 0 .3.2.65.78.54A10.52 10.52 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5Z"/></svg>',
    location: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 9 12 4 2 9l10 5 10-5Z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="m8.5 12.5-2 8 5.5-3 5.5 3-2-8"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
    repo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3V4Z"/><path d="M4 17a3 3 0 0 1 3-3h13"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/></svg>',
    computer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M8 21h8"/></svg>',
    checklist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="18" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m8 12 3 3 5-6"/></svg>',
    bug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="14" rx="5"/><path d="m9 7-3-4m9 4 3-4M3 10h4m10 0h4M3 15h4m10 0h4M4 21l4-4m8 0 4 4M12 10v11"/></svg>',
    report: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h9l5 5v13H5zM14 3v5h5M8 17v-3m4 3v-6m4 6v-4"/></svg>',
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="6" width="14" height="14" rx="3"/><path d="M12 2v4M2 10h3M2 16h3M19 10h3M19 16h3M9 16h6"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/></svg>',
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;" }[c]));
  const isPlaceholder = (v) => typeof v === "string" && v.trim().startsWith("PLACEHOLDER");
  const safeHref = (v, fallback = "#") => (!v || isPlaceholder(v)) ? fallback : v;
  const displayOrPlaceholder = (v) => isPlaceholder(v) ? `<span class="mono" style="color:var(--amber)">${esc(v)}</span>` : esc(v);

  /* ------------------------------------------------------------
     HERO
  ------------------------------------------------------------ */
  function renderHero() {
    document.getElementById("heroName").textContent = d.profile.name;
    document.getElementById("heroTitle").textContent = `// ${d.profile.title}`;
    document.getElementById("heroHeadline").textContent = d.profile.headline;
    document.getElementById("heroIntro").textContent = d.profile.intro;

    document.title = `${d.profile.name} | ${d.profile.title}`;

    const gh = safeHref(d.profile.github);
    const li = safeHref(d.profile.linkedin);
    document.getElementById("heroGithub").href = gh;
    document.getElementById("heroLinkedin").href = li;
    document.getElementById("navGithub").href = gh;
    document.getElementById("navLinkedin").href = li;

    const resumeBtn = document.getElementById("heroResumeBtn");
    resumeBtn.href = d.profile.resumePath;

    // Simulated terminal lines
    const lines = [
      `<span class="prompt">$</span> whoami`,
      `<span class="path">Hafis Sabeer</span>`,
      `<span class="prompt">$</span> cat profile.json`,
      `<span class="muted">{</span>`,
      `&nbsp;&nbsp;<span class="path">"role"</span>: "IT & Technology Professional",`,
      `&nbsp;&nbsp;<span class="path">"experience"</span>: "2 years",`,
      `&nbsp;&nbsp;<span class="path">"background"</span>: "Enterprise Software QA",`,
      `&nbsp;&nbsp;<span class="path">"focus"</span>: [`,
      `&nbsp;&nbsp;&nbsp;&nbsp;"IT Infrastructure & Support",`,
      `&nbsp;&nbsp;&nbsp;&nbsp;"Networking & Systems",`,
      `&nbsp;&nbsp;&nbsp;&nbsp;"Software Quality & Automation"`,
      `&nbsp;&nbsp;]`,
      `<span class="muted">}</span>`,
    ];
    const body = document.getElementById("terminalBody");
    lines.forEach((html, i) => {
      const el = document.createElement("div");
      el.className = "t-line";
      el.style.animationDelay = `${0.15 + i * 0.15}s`;
      el.innerHTML = html;
      body.appendChild(el);
    });
    const summary = document.createElement("div");
    summary.className = "terminal-summary t-line";
    summary.style.animationDelay = `${0.15 + lines.length * 0.15}s`;
    summary.innerHTML = `<span class="status">● Open to opportunities</span><span class="cursor-blink"></span>`;
    body.appendChild(summary);
  }

  /* ------------------------------------------------------------
     ABOUT
  ------------------------------------------------------------ */
  function renderAbout() {
    const text = document.getElementById("aboutText");
    text.innerHTML = d.aboutParagraphs.map(p => `<p>${esc(p)}</p>`).join("");

    const card = document.getElementById("summaryCard");
    card.innerHTML = d.aboutSummary.map(row => `
      <div class="summary-row">
        <span class="k mono">${esc(row.label)}</span>
        <span class="v">${esc(row.value)}</span>
      </div>`).join("");
  }

  /* ------------------------------------------------------------
     SKILLS
  ------------------------------------------------------------ */
  function renderSkills() {
    const grid = document.getElementById("skillsGrid");

    grid.innerHTML = d.skillCategories.map(cat => `
      <div class="skill-card">
        <div class="skill-card-head">
          <div class="skill-icon">
            ${ICONS[cat.icon] || ICONS.code}
          </div>

          <div class="skill-card-title">
            <h3>${esc(cat.category)}</h3>
            ${cat.experience ? `
              <span class="skill-experience">
                ${esc(cat.experience)}
              </span>
            ` : ""}
          </div>
        </div>

        <div class="badge-row">
          ${cat.skills.map(s => `
            <span class="badge">${esc(s)}</span>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  /* ------------------------------------------------------------
     PROJECTS
  ------------------------------------------------------------ */

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");

    const statusOrder = {
      "Completed": 0,
      "In Progress": 1,
      "Planned": 2
    };

    const statusClasses = {
      "Completed": "status-completed",
      "In Progress": "status-progress",
      "Planned": "status-planned"
    };

    const projects = [...d.projects].sort((a, b) => {
      const aHasDemo = safeHref(a.demo, null) ? 1 : 0;
      const bHasDemo = safeHref(b.demo, null) ? 1 : 0;

      return (
        bHasDemo - aHasDemo ||
        (statusOrder[a.status] ?? 99) -
        (statusOrder[b.status] ?? 99)
      );
    });

    grid.innerHTML = projects.map(p => {
      const ghHref = safeHref(p.github, null);
      const demoHref = safeHref(p.demo, null);
      const statusClass = statusClasses[p.status] || "";

      return `
        <article class="project-card">

          <div class="project-card-top">
            <div class="project-heading">
              <span class="project-category">
                ${esc(p.category || "Project")}
              </span>
              <h3>${esc(p.title)}</h3>
            </div>

            <span class="project-tag ${statusClass}">
              ${esc(p.status || "Project")}
            </span>
          </div>

          <p class="desc">${esc(p.description)}</p>

          ${p.features && p.features.length ? `
            <div class="project-features-label">
              ${p.status === "Planned"
                ? "Planned Features"
                : "Key Features"}
            </div>

            <ul class="project-features">
              ${p.features.map(f => `
                <li>${esc(f)}</li>
              `).join("")}
            </ul>
          ` : ""}

          <div class="tech-row">
            ${p.technologies.map(t => `
              <span class="tech-chip mono">
                ${esc(t)}
              </span>
            `).join("")}
          </div>

          ${ghHref || demoHref ? `
            <div class="project-actions">
              ${ghHref ? `
                <a class="btn btn-secondary btn-sm"
                  href="${esc(ghHref)}"
                  target="_blank"
                  rel="noopener">
                  ${ICONS.github} View Code
                </a>
              ` : ""}

              ${demoHref ? `
                <a class="btn btn-primary btn-sm"
                  href="${esc(demoHref)}"
                  target="_blank"
                  rel="noopener">
                  Live Demo
                </a>
              ` : ""}
            </div>
          ` : ""}

        </article>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------
     AUTOMATION SHOWCASE
  ------------------------------------------------------------ */
  function renderAutomation() {
    const pipeline = document.getElementById("pipeline");
    pipeline.innerHTML = d.automationPipeline.map((step, i) => `
      <div class="pipeline-step">
        <span class="pipeline-node mono">
          ${String(i + 1).padStart(2, "0")}
        </span>

        <span class="pipeline-label">
          ${esc(step)}
        </span>
      </div>
    `).join("");

    const grid = document.getElementById("automationGrid");
    grid.innerHTML = d.automationCards.map(c => `
      <div class="automation-card">

        <div class="automation-icon">
          ${ICONS[c.icon] || ICONS.automation}
        </div>

        <h3>${esc(c.title)}</h3>

        <p>${esc(c.detail)}</p>

      </div>
    `).join("");
  }

  /* ------------------------------------------------------------
     EXPERIENCE / TIMELINE
  ------------------------------------------------------------ */
  function renderTimeline() {
    const timeline = document.getElementById("timeline");

    timeline.innerHTML = d.careerJourney.map(item => `
      <div class="timeline-item">
        <div class="timeline-card">

          <div class="timeline-top">
            <div>
              <h3 class="timeline-role">
                ${displayOrPlaceholder(item.role)}
              </h3>

              <div class="timeline-org">
                ${displayOrPlaceholder(item.organization)}
              </div>

              ${item.location ? `
                <div class="timeline-location">
                  ${ICONS.location}
                  ${esc(item.location)}
                </div>
              ` : ""}
            </div>

            <div class="timeline-duration mono">
              ${displayOrPlaceholder(item.duration)}
            </div>
          </div>

          ${item.achievements?.length ? `
            <div class="timeline-achievements">
              ${item.achievements.map(a => `
                <div class="achievement-card">
                  <div class="achievement-value">
                    ${esc(a.value)}
                  </div>
                  <div class="achievement-label">
                    ${esc(a.label)}
                  </div>
                </div>
              `).join("")}
            </div>
          ` : ""}

          <h4 class="timeline-label">
            Roles & Responsibilities
          </h4>

          <ul class="timeline-resp">
            ${item.responsibilities.map(r => `
              <li>${displayOrPlaceholder(r)}</li>
            `).join("")}
          </ul>

          <div class="timeline-tools">
            <h4 class="timeline-label">
              Technologies & Tools
            </h4>

            <div class="timeline-tech">
              ${item.technologies.map(t => `
                <span class="tech-chip mono">${esc(t)}</span>
              `).join("")}
            </div>
          </div>

        </div>
      </div>
    `).join("");
  }

  /* ------------------------------------------------------------
     EDUCATION
  ------------------------------------------------------------ */
  function renderEducation() {
    const e = d.education;

    document.getElementById("educationCard").innerHTML = `
      <div class="education-header">
        <div class="education-icon">
          ${ICONS.cap}
        </div>

        <div class="education-info">
          <h3>${esc(e.degree)}</h3>

          <p class="education-institution">
            ${displayOrPlaceholder(e.institution)}
          </p>

          <p class="education-meta">
            Graduated in ${displayOrPlaceholder(e.graduationYear)}
          </p>
        </div>
      </div>

      <div class="education-coursework">
        <h4>Relevant Coursework</h4>

        <div class="education-course-list">
          ${e.coursework.map(c => `
            <span class="badge">${displayOrPlaceholder(c)}</span>
          `).join("")}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------
     CERTIFICATIONS
  ------------------------------------------------------------ */
  function renderCertifications() {
    const grid = document.getElementById("certsGrid");

    const certifications = [...d.certifications].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    );

    grid.innerHTML = certifications.map(c => {
      const link = safeHref(c.link, null);

      return `
        <div class="cert-card ${c.featured ? "cert-featured" : ""}">
          <div class="cert-icon">
            ${ICONS.award}
          </div>

          <div class="cert-content">

            ${c.featured ? `
              <span class="cert-featured-label mono">
                Featured Certification
              </span>
            ` : ""}

            <h3>${esc(c.name)}</h3>

            <p class="cert-meta">
              <strong>${esc(c.issuer)}</strong>
              &middot; ${esc(c.year)}
            </p>

            ${c.type ? `
              <p class="cert-type">${esc(c.type)}</p>
            ` : ""}

            ${link ? `
              <a class="cert-link"
                href="${esc(link)}"
                target="_blank"
                rel="noopener">
                ${ICONS.link}
                ${c.featured ? "Verify credential" : "View certificate"}
              </a>
            ` : ""}

          </div>
        </div>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------
     GITHUB
  ------------------------------------------------------------ */
  function renderGithub() {
    const g = d.github;
    const card = document.getElementById("githubProfileCard");

    const profileHref = safeHref(g.profileUrl, null);
    const repositoriesHref = safeHref(g.repositoriesUrl, null);

    card.innerHTML = `
      <div class="github-profile-top">

        <div class="github-profile-icon">
          ${ICONS.github}
        </div>

        <div class="github-profile-identity">
          <h3>${esc(g.name)}</h3>
          <span class="github-username mono">
            @${esc(g.username)}
          </span>
          <p>${esc(g.description)}</p>
        </div>

      </div>

      <div class="github-interests">
        <h4>Areas of Interest</h4>

        <div class="github-interest-list">
          ${g.interests.map(interest => `
            <span class="tech-chip mono">
              ${esc(interest)}
            </span>
          `).join("")}
        </div>
      </div>

      <div class="github-profile-actions">

        ${profileHref ? `
          <a href="${esc(profileHref)}"
            target="_blank"
            rel="noopener"
            class="btn btn-primary">
            ${ICONS.github}
            View GitHub Profile
          </a>
        ` : ""}

        ${repositoriesHref ? `
          <a href="${esc(repositoriesHref)}"
            target="_blank"
            rel="noopener"
            class="btn btn-secondary">
            ${ICONS.repo}
            Explore Repositories
          </a>
        ` : ""}

      </div>
    `;
  }

  /* ------------------------------------------------------------
     RESUME CTA
  ------------------------------------------------------------ */
  function renderResume() {
    const grid = document.getElementById("resumeGrid");

    grid.innerHTML = d.resumes.map(r => {
      const path = safeHref(r.path, null);

      return `
        <article class="resume-card">
          <div class="resume-card-top">
            <div class="resume-icon">
              ${ICONS[r.icon] || ICONS.repo}
            </div>

            <span class="resume-status ${path ? "available" : "upcoming"}">
              ${path ? "Available" : "Coming Soon"}
            </span>
          </div>

          <h3>${esc(r.title)}</h3>

          <p class="resume-description">
            ${esc(r.description)}
          </p>

          <div class="resume-tags">
            ${r.tags.map(t => `
              <span class="tech-chip mono">${esc(t)}</span>
            `).join("")}
          </div>

          <div class="resume-actions">
            ${path ? `
              <a href="${esc(path)}"
                class="btn btn-secondary"
                target="_blank"
                rel="noopener">
                View Resume
              </a>

              <a href="${esc(path)}"
                class="btn btn-primary"
                download>
                Download PDF
              </a>
            ` : `
              <div class="resume-unavailable">
                Resume currently in preparation.
              </div>
            `}
          </div>
        </article>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------
     CONTACT + FOOTER
  ------------------------------------------------------------ */
  function renderContact() {
    const rows = [
      {
        icon: "mail",
        label: "Email",
        value: d.profile.email,
        href: isPlaceholder(d.profile.email)
          ? null
          : `mailto:${d.profile.email}`
      },
      {
        icon: "linkedin",
        label: "LinkedIn",
        value: d.profile.name,
        href: safeHref(d.profile.linkedin, null)
      },
      {
        icon: "github",
        label: "GitHub",
        value: "@haafiiz",
        href: safeHref(d.profile.github, null)
      }
    ];

    document.getElementById("contactList").innerHTML = rows.map(r => `
      <a class="contact-row"
        href="${r.href ? esc(r.href) : '#contact'}"
        ${r.href && r.icon !== "mail" ? 'target="_blank" rel="noopener"' : ''}>

        <span class="ci">${ICONS[r.icon]}</span>

        <span class="contact-row-content">
          <span class="cl">${esc(r.label)}</span><br/>
          <span class="cv">${displayOrPlaceholder(r.value)}</span>
        </span>

        <span class="contact-arrow" aria-hidden="true">
          ↗
        </span>

      </a>
    `).join("");

    const footerLinks = document.getElementById("footerLinks");

    footerLinks.innerHTML = `
      <a href="${safeHref(d.profile.github)}"
        target="_blank" rel="noopener">GitHub</a>

      <a href="${safeHref(d.profile.linkedin)}"
        target="_blank" rel="noopener">LinkedIn</a>

      <a href="${isPlaceholder(d.profile.email) ? '#contact' : 'mailto:' + esc(d.profile.email)}">Email</a>
    `;
  }

  /* ------------------------------------------------------------
   CONTACT FORM — Formspree integration
   Handles asynchronous submission, loading state,
   success feedback, and error handling.
------------------------------------------------------------ */
  function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    status.textContent = "";
    status.className = "form-status";

    try {
      const response = await fetch("https://formspree.io/f/xkjnljyy", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        form.reset();
        status.textContent = "Thanks! Your message has been sent.";
        status.classList.add("success");
      } else {
        const data = await response.json().catch(() => ({}));
        status.textContent =
          data.errors?.[0]?.message ||
          "Something went wrong. Please try again.";
        status.classList.add("error");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      status.textContent =
        "Unable to send your message. Please try again.";
      status.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  });
}

  /* ------------------------------------------------------------
     NAV: scroll state, mobile menu, active link, back-to-top
  ------------------------------------------------------------ */
  function initNav() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    const backToTop = document.getElementById("backToTop");

    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));

    const navAnchors = [...links.querySelectorAll("a")];

    const sections = [...document.querySelectorAll("section[id]")]
      .filter(section =>
        navAnchors.some(anchor =>
          anchor.getAttribute("href") === `#${section.id}`
        )
      );

    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 10);
      backToTop.classList.toggle("show", window.scrollY > 700);

      let current = sections[0]?.id;
      for (const s of sections) {
        if (window.scrollY >= s.offsetTop - 140) current = s.id;
      }
      navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
    };
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ------------------------------------------------------------
     SCROLL REVEALS
  ------------------------------------------------------------ */
  function initReveals() {
    const targets = document.querySelectorAll(".reveal, .automation-card");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("in-view"), (i % 4) * 70);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    targets.forEach(t => io.observe(t));
  }

  /* ------------------------------------------------------------
     INIT
  ------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderAutomation();
    renderTimeline();
    renderEducation();
    renderCertifications();
    renderGithub();
    renderResume();
    renderContact();
    initContactForm();
    initNav();
    initReveals();
  });
})();
