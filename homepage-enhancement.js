/* Learn with Luswa homepage layer.
   This file keeps the existing lesson engine in script.js and replaces only its home screen. */
(() => {
  const app = document.getElementById("app");
  if (!app) return;

  const topics = [
    ["HTML","H","Learn the structure of web pages","#html","available"],
    ["CSS","C","Style beautiful websites","","coming"],
    ["JavaScript","JS","Make websites interactive","","coming"],
    ["C Programming","C","Start programming from the basics","#c","available"],
    ["C++","C+","Explore object-oriented programming","","coming"],
    ["Python","Py","Learn a beginner-friendly language","","coming"],
    ["Java","J","Build applications with Java","","coming"],
    ["PHP","PHP","Learn server-side web development","","coming"],
    ["SQL","SQL","Work with databases","","coming"],
    ["AI","AI","Explore artificial intelligence","","coming"]
  ];

  function renderHome() {
    app.innerHTML = `
      <section class="hero">
        <div class="hero-inner">
          <span class="eyebrow">A better way to learn technology</span>
          <h1>Learn to code.<br><span class="accent">Build your future.</span></h1>
          <p class="hero-subtitle">Practical, beginner-friendly programming lessons to help you learn one step at a time.</p>
          <div class="fade-line" aria-live="polite">Learn C programming</div>
          <form class="search-wrap" id="courseSearch" role="search">
            <input id="courseQuery" type="search" placeholder="Search tutorials and courses..." aria-label="Search tutorials and courses">
            <button type="submit">Search</button>
          </form>
          <div class="hero-note">Free tutorials · Simple examples · Learn at your own pace</div>
        </div>
      </section>

      <section class="section" id="tutorials">
        <div class="section-heading">
          <h2>Choose what you want to learn</h2>
          <p>Start with the basics and build your skills through practice.</p>
        </div>
        <div class="topic-grid" id="topicGrid">
          ${topics.map(([name,icon,desc,href,status]) => `
            <a class="topic-card ${status === "coming" ? "coming" : ""}" ${href ? `href="${href}"` : `href="#tutorials" data-coming="${name}"`} data-topic="${name.toLowerCase()} ${desc.toLowerCase()}">
              <span class="topic-icon">${icon}</span><strong>${name}</strong><small>${status === "coming" ? "Coming soon" : desc}</small>
            </a>`).join("")}
        </div>
        <p id="searchMessage" role="status" style="text-align:center;color:#62717e;margin-top:18px"></p>
      </section>

      <section class="section" id="references">
        <div class="section-heading">
          <h2>Learn, practise and improve</h2>
          <p>Everything you need to keep moving forward.</p>
        </div>
        <div class="resource-grid">
          <a class="resource-card" href="#c"><span>📘</span><h3>Tutorials</h3><p>Follow clear lessons from beginner to advanced.</p></a>
          <a class="resource-card" href="#c"><span>⌘</span><h3>Code examples</h3><p>Understand concepts through practical examples.</p></a>
          <a class="resource-card" href="#exam"><span>✓</span><h3>Quizzes</h3><p>Check what you have learned along the way.</p></a>
          <a class="resource-card" href="#practice"><span>⚡</span><h3>Practice</h3><p>Challenge yourself and strengthen your skills.</p></a>
        </div>
      </section>

      <section class="section" id="practice">
        <div class="callout">
          <div><h2>Ready to write your first program?</h2><p>Start learning C programming with guided lessons and practice questions.</p></div>
          <a class="primary-btn" href="#c">Start learning C →</a>
        </div>
      </section>
    `;

    const phrases = ["Learn C programming","Build real projects","Create your first website","Practise every day"];
    const fade = app.querySelector(".fade-line");
    let phrase = 0;
    if (fade) {
      fade.textContent = phrases[0];
      setInterval(() => {
        phrase = (phrase + 1) % phrases.length;
        fade.textContent = phrases[phrase];
      }, 3200);
    }

    const form = app.querySelector("#courseSearch");
    const input = app.querySelector("#courseQuery");
    const message = app.querySelector("#searchMessage");
    const filter = () => {
      const query = input.value.trim().toLowerCase();
      let visible = 0;
      app.querySelectorAll(".topic-card").forEach(card => {
        const match = !query || card.dataset.topic.includes(query);
        card.hidden = !match;
        if (match) visible++;
      });
      message.textContent = query && !visible ? "No matching course yet. Try C, HTML, CSS or JavaScript." : "";
    };
    form.addEventListener("submit", e => { e.preventDefault(); filter(); app.querySelector("#tutorials").scrollIntoView({behavior:"smooth"}); });
    input.addEventListener("input", filter);

    app.querySelectorAll("[data-coming]").forEach(card => card.addEventListener("click", e => {
      e.preventDefault();
      message.textContent = `${card.dataset.coming} lessons are coming soon. We are building the course step by step.`;
    }));
  }

  // The original lesson router calls showHome() when the URL has no hash.
  // Replace that home renderer and initialise the redesigned home page.
  window.showHome = renderHome;
  if (!location.hash || location.hash === "#") renderHome();

  const menuButton = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobileMenu");
  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "✕" : "☰";
    });
    menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menu.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }));
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
