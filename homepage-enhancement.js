/* Learn with Luswa homepage layer.
   This file keeps the existing lesson engine in script.js and replaces only its home screen. */
(() => {
  const app = document.getElementById("app");
  if (!app) return;

  const topics = [
    ["C Programming","C","Learn programming fundamentals and problem solving","#c","available"],
    ["HTML","5","Build the structure of web pages","#html","available"],
    ["CSS","3","Style pages with layouts and responsive design","","coming"],
    ["JavaScript","JS","Make websites interactive","","coming"],
    ["Python","Py","Learn a beginner-friendly programming language","","coming"]
  ];

  let rotation;

  function renderHome() {
    clearInterval(rotation);
    app.innerHTML = `
      <section class="hero">
        <div class="hero-inner">
          <span class="eyebrow">A better way to learn technology</span>
          <h1>Learn to code.<br><span class="accent">Build your future.</span></h1>
          <p class="hero-subtitle">Practical, beginner-friendly programming lessons to help you learn one step at a time.</p>
          <div class="fade-line">Learn C programming</div>
          <form class="search-wrap" id="courseSearch" role="search">
            <input id="courseQuery" type="search" placeholder="Search tutorials and courses..." aria-label="Search tutorials and courses">
            <button type="submit">Search</button>
          </form>
          <div class="hero-note">Free tutorials · Simple examples · Learn at your own pace</div>
          <div class="hero-results" id="homeResults" hidden>
            <p id="homeStatus" role="status"></p>
            <ul></ul>
          </div>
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
          <a class="resource-card" href="#tutorials"><span>📘</span><h3>Tutorials</h3><p>Follow clear lessons from beginner to advanced.</p></a>
          <a class="resource-card" href="#c"><span>⌘</span><h3>Code examples</h3><p>Understand concepts through practical examples.</p></a>
          <a class="resource-card" href="#exam"><span>✓</span><h3>Quizzes</h3><p>Check what you have learned along the way.</p></a>
          <a class="resource-card" href="#practice"><span>⚡</span><h3>Practice</h3><p>Challenge yourself and strengthen your skills.</p></a>
        </div>
      </section>

      <section class="section" id="practice">
        <div class="callout">
          <div><h2>Ready to write your first program?</h2><p>Start with C or HTML: short lessons with quick checks and exercises.</p></div>
          <a class="primary-btn" href="#tutorials">Explore courses →</a>
        </div>
      </section>
    `;

    const phrases = ["Learn C programming","Build real projects","Create your first website","Practise every day"];
    const fade = app.querySelector(".fade-line");
    let phrase = 0;
    if (fade && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fade.textContent = phrases[0];
      rotation = setInterval(() => {
        phrase = (phrase + 1) % phrases.length;
        fade.textContent = phrases[phrase];
      }, 3200);
    }

    const form = app.querySelector("#courseSearch");
    const input = app.querySelector("#courseQuery");
    const message = app.querySelector("#searchMessage");
    const panel = app.querySelector("#homeResults");
    const status = app.querySelector("#homeStatus");
    const filter = () => {
      const query = input.value.trim();
      // findLessons() lives in script.js, so both search boxes give the same results.
      const lessonsFound = findLessons(query);
      let courses = 0;
      app.querySelectorAll(".topic-card").forEach(card => {
        const match = !query || matchesQuery(card.dataset.topic, query);
        card.hidden = !match;
        if (match) courses++;
      });
      panel.hidden = !query;
      panel.querySelector("ul").innerHTML = resultItems(lessonsFound);
      status.textContent = lessonsFound.length
        ? `${lessonsFound.length} lesson result${lessonsFound.length > 1 ? "s" : ""}`
        : courses ? "No lessons match. See the courses below." : "No match. Try loop, pointer, image, C or HTML.";
      message.textContent = query && !courses ? "No course name matches this search." : "";
    };
    form.addEventListener("submit", e => {
      e.preventDefault();
      filter();
      const first = panel.querySelector("a");
      if (first) first.focus();
      else if (input.value.trim()) app.querySelector("#tutorials").scrollIntoView();
    });
    input.addEventListener("input", filter);

    app.querySelectorAll("[data-coming]").forEach(card => card.addEventListener("click", e => {
      e.preventDefault();
      message.textContent = `${card.dataset.coming} lessons are coming soon. We are building the course step by step.`;
    }));
  }

  // script.js calls showHome() for the home page. Replace that renderer with this one.
  // The menu and footer year are handled in script.js only.
  window.showHome = renderHome;
})();
