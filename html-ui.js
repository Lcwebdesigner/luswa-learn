// Tutorial-style layout for the HTML course. Replaces showHtml() from script.js.
(() => {
  // Styles live here so this file works with any version of style.css
  document.head.insertAdjacentHTML("beforeend", `<style>
/* HTML tutorial layout */
#app .hx-bar{display:flex;overflow-x:auto;background:#24332d;border-radius:8px;margin-bottom:20px}
#app .hx-bar a{color:#fff;text-decoration:none;padding:12px 18px;white-space:nowrap;font-weight:600}
#app .hx-bar a.on{background:#04aa6d}
#app .hx-pager{display:flex;justify-content:space-between;gap:12px;margin:18px 0 26px}
#app .hx-pager a,#app .hx-green,#app .hx-try,#app .hx-run,#app .hx-submit,#app .hx-quiz{display:inline-block;width:auto;border:1px solid #067a4e;border-radius:7px;padding:12px 22px;background:#067a4e;color:#fff;font-family:inherit;font-size:16px;font-weight:600;line-height:1.2;text-decoration:none;cursor:pointer}
#app .hx-pager a.hx-prev{background:#fff;color:#15211c;border-color:#15211c}
#app .hx-card{border:1px solid #dce8e1;border-radius:14px;padding:22px;margin-bottom:28px}
#app .hx-card h2{margin-top:0}
#app .hx-example{background:#eceff0;border-radius:8px;padding:16px;margin:16px 0 26px}
#app .hx-example h3{margin:0 0 10px}
#app .hx-example pre{background:#fff;color:#26322d;border:0;border-left:5px solid #04aa6d;border-radius:0;box-shadow:none;margin:0 0 14px}
#app .hx-example pre b{color:#a52a5a;font-weight:400}
#app .hx-example pre u{color:#9a3412;text-decoration:none}
#app .hx-example pre i{color:#4b6b4b}
#app .hx-editor textarea{display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:12px;font:13px/1.6 ui-monospace,Consolas,monospace;border:1px solid #b9c8c0;border-radius:8px}
#app .hx-editor{margin-top:16px}
#app .hx-list{display:grid;gap:12px;margin:16px 0 28px}
#app .hx-list a{background:#e8eaed;border-radius:8px;padding:16px;text-align:center;text-decoration:none;color:#111}
#app .hx-exercise{background:#2b3444;color:#fff;border-radius:14px;padding:22px 18px;margin:28px 0;text-align:center}
#app .hx-exercise h2,#app .hx-exercise p{color:#fff;margin-top:0}
#app .hx-exercise label{display:flex;gap:10px;align-items:flex-start;text-align:left;background:#4a5366;border-radius:7px;padding:13px;margin:8px 0;cursor:pointer;font-family:ui-monospace,Consolas,monospace;overflow-wrap:anywhere}
#app .hx-exercise .hx-submit{margin:12px 0}
</style>`);
  const read = () => { try { return JSON.parse(localStorage.getItem("done-html2")) || []; } catch (e) { return []; } };
  const save = i => { try { localStorage.setItem("done-html2", JSON.stringify([...new Set([...read(), i])])); } catch (e) {} };
  const shuffle = a => [...a].sort(() => Math.random() - .5);
  const paint = code => esc(code).replace(/(&lt;!--[\s\S]*?-->)|(&lt;\/?[!\w][^\s>]*)([^>]*)(>)/g,
    (m, comment, tag, attrs, end) => comment ? `<i>${comment}</i>` : `<b>${tag}</b><u>${attrs}</u><b>${end}</b>`);
  const bar = `<nav class="hx-bar" aria-label="Courses"><a href="#html" class="on">HTML</a><a href="#c">C</a><a href="#tutorials">All courses</a></nav>`;
  const pager = (prev, prevText, next, nextText) => `<div class="hx-pager"><a class="hx-prev" href="${prev}">❮ ${prevText}</a><a class="hx-next" href="${next}">${nextText} ❯</a></div>`;
  const example = (heading, code) => `<div class="hx-example"><h3>${heading}</h3><pre>${paint(code)}</pre><button type="button" class="hx-try">Try it Yourself »</button></div>`;
  const exercise = i => {
    const l = htmlLessons[i];
    return `<div class="hx-exercise"><h2>Exercise</h2><p>${l.q}</p>${shuffle(l.a).map(o => `<label><input type="radio" name="ex" value="${l.a.indexOf(o)}"> <span>${esc(o)}</span></label>`).join("")}<button type="button" class="hx-submit">Submit Answer »</button><p class="hx-msg" role="status"></p></div>`;
  };

  // "Try it Yourself": an editor with a live result, right under the example
  function wireExamples(codes) {
    app.querySelectorAll(".hx-try").forEach((button, n) => button.onclick = () => {
      const box = button.parentElement;
      if (box.querySelector("textarea")) return;
      box.insertAdjacentHTML("beforeend", `<div class="hx-editor"><label>Edit the code<textarea spellcheck="false" autocapitalize="off" autocomplete="off" rows="9"></textarea></label><button type="button" class="hx-run">Run ▶</button><iframe title="Result" sandbox></iframe></div>`);
      const area = box.querySelector("textarea"), frame = box.querySelector("iframe");
      area.value = codes[n];
      const run = () => frame.srcdoc = area.value;
      box.querySelector(".hx-run").onclick = run;
      run();
    });
  }
  function wireExercise(i) {
    const submit = app.querySelector(".hx-submit");
    submit.onclick = () => {
      const pick = app.querySelector("input[name=ex]:checked"), msg = app.querySelector(".hx-msg");
      if (!pick) { msg.textContent = "Choose an answer first."; return; }
      const ok = pick.value === "0";
      if (ok) save(i);
      msg.textContent = ok ? "Correct. Well done." : "Not yet. Try another answer.";
    };
  }

  function quiz() {
    const qs = htmlLessons.map(l => ({ q: l.q, right: l.a[0], opts: shuffle(l.a) }));
    app.innerHTML = `${bar}<h1>HTML Quiz</h1><p>${qs.length} questions.</p>${qs.map((x, n) => `<fieldset><legend>${n + 1}. ${esc(x.q)}</legend>${x.opts.map((o, k) => `<label><input type="radio" name="q${n}" value="${k}"> ${esc(o)}</label>`).join("")}<p id="f${n}"></p></fieldset>`).join("")}<button type="button" class="hx-submit">Check my score</button><p class="hx-msg" role="status"></p><p><a href="#tutorials">All courses</a></p>`;
    app.querySelector(".hx-submit").onclick = () => {
      const picks = qs.map((x, n) => app.querySelector(`input[name=q${n}]:checked`));
      const left = picks.filter(p => !p).length, msg = app.querySelector(".hx-msg");
      if (left) { msg.textContent = `Answer the remaining ${left} to see your score.`; return; }
      let score = 0;
      qs.forEach((x, n) => {
        const ok = x.opts[picks[n].value] === x.right;
        if (ok) score++;
        document.getElementById("f" + n).textContent = ok ? "Correct" : "Wrong. Answer: " + x.right;
      });
      msg.textContent = `You scored ${score} of ${qs.length}.`;
    };
    scrollTo(0, 0);
  }

  function intro() {
    const first = htmlLessons[0].s[0][2], done = read();
    const ref = "https://developer.mozilla.org/en-US/docs/Web/HTML/";
    app.innerHTML = `${bar}<h1>HTML Tutorial</h1>${pager("#tutorials", "Home", "#html-1", "Next")}
      <div class="hx-card"><h2>Learn HTML</h2><p>HTML is the language that gives web pages their structure.</p><p>With it you can build your own website, one element at a time.</p><a class="hx-green" href="#html-1">Learn HTML now ❯</a></div>
      <h2>Learning by Examples</h2><p>Change the code in any example and see the result straight away.</p>${example("Example", first)}
      <h2>HTML Lessons</h2><p>${done.length} of ${htmlLessons.length} exercises passed</p><progress value="${done.length}" max="${htmlLessons.length}" aria-label="Course progress"></progress>
      <div class="hx-list">${htmlLessons.map((l, n) => `<a href="#html-${n + 1}">${n + 1}. ${l.t}${done.includes(n) ? " ✓" : ""}</a>`).join("")}</div>
      ${exercise(8)}
      <h2>HTML Quiz</h2><p>Test what you know.</p><button type="button" class="hx-quiz">Start HTML Quiz!</button>
      <h2>Track Your Progress</h2><p>No account needed. Your passed exercises are saved in this browser.</p><a class="hx-green" href="#dashboard">Open my dashboard »</a>
      <h2>HTML References</h2><p>Full references on MDN (opens in a new tab):</p>
      <div class="hx-list">${[["HTML Elements", "Reference/Elements"], ["Attributes", "Reference/Attributes"], ["Global Attributes", "Reference/Global_attributes"]].map(([n, u]) => `<a href="${ref}${u}" target="_blank" rel="noopener">${n} ↗</a>`).join("")}</div>`;
    wireExamples([first]);
    wireExercise(8);
    app.querySelector(".hx-quiz").onclick = quiz;
  }

  function lesson(i) {
    const l = htmlLessons[i], last = i === htmlLessons.length - 1;
    const nav = pager(i ? `#html-${i}` : "#html", "Previous", last ? "#html" : `#html-${i + 2}`, last ? "Finish" : "Next");
    app.innerHTML = `${bar}<h1>${i ? "HTML " + l.t : l.t.replace("to HTML", "").replace(/^/, "HTML ").trim()}</h1>${nav}
      ${l.s.map(([h, text, code]) => `<h2>${h}</h2><p>${text}</p>${code ? example("Example", code) : ""}`).join("")}
      ${exercise(i)}<h2>Your turn</h2><p>${l.x}</p>${nav}`;
    wireExamples(l.s.map(s => s[2]).filter(Boolean));
    wireExercise(i);
  }

  window.showHtml = () => {
    const i = Number(location.hash.split("-")[1]) - 1;
    htmlLessons[i] ? lesson(i) : intro();
  };
  if (location.hash.startsWith("#html")) { show(); updatePage(); }
})();
