// CSS tutorial. Self-contained: needs only one <script> line in index.html (after html-ui.js).
(() => {
  // s: [heading, text, css, page] ; css is shown, page is the HTML it styles
  const PAGE = `<h1>Luswa Library</h1>\n<p class="intro">Open every weekday.</p>\n<p id="note">Bring your card.</p>`;
  const L = [
  {t:"Introduction",s:[["What is CSS?","<ul><li>CSS means Cascading Style Sheets</li><li>HTML gives a page its structure; CSS gives it its look</li><li>One CSS file can style many pages</li></ul>",`body { background-color: #eef7f1; }\nh1 { color: darkgreen; text-align: center; }\np { font-size: 18px; }`]],demo:1,
    q:"What does CSS stand for?",a:["Cascading Style Sheets","Creative Style System","Computer Styled Sections"],x:"Change the page background in the example."},
  {t:"Syntax",s:[["Rules","A rule has a <b>selector</b> and a block in curly braces. Each declaration is <b>property: value;</b>",`h1 {\n  color: teal;\n  font-size: 28px;\n}`]],
    q:"What separates a property from its value?",a:["A colon","An equals sign","A comma"],x:"Add a declaration that centres the heading."},
  {t:"Selectors",s:[["Element, class and id","An element name selects every such element. A dot selects a class. A # selects one id.",`p { color: gray; }\n.intro { font-weight: bold; }\n#note { color: crimson; }`],["Universal and grouping","* selects everything. A comma lets several selectors share a rule.",`* { font-family: sans-serif; }\nh1, p { text-align: center; }`]],
    q:"Which symbol selects an id?",a:["#",".","*"],x:"Give the intro class a yellow background.",
    c:{steps:["Set all <b>p</b> text to <b>dimgray</b>","Give <b>.intro</b> a <b>yellow</b> background"],checks:[["p","color","rgb(105, 105, 105)"],[".intro","backgroundColor","rgb(255, 255, 0)"]]}},
  {t:"How To Add CSS",s:[["External CSS","Put rules in a .css file and link it in the head: <code>&lt;link rel=\"stylesheet\" href=\"mystyle.css\"&gt;</code>. One file can restyle a whole site.",""],["Internal CSS","Write rules inside a &lt;style&gt; element in the head.",`h1 { color: maroon; margin-left: 30px; }`],["Inline CSS","The style attribute styles a single element.","",`<h1 style="color: navy;">Inline heading</h1>`],["Which one wins?","Inline styles beat style sheets. Between equally specific rules in style sheets, the one read last wins.",`h1 { color: navy; }\nh1 { color: orange; }`]],
    q:"Where does internal CSS go?",a:["In a style element","In a link element","In a script element"],x:"Swap the two h1 rules and run it again."},
  {t:"Comments",s:[["Writing comments","A CSS comment starts with /* and ends with */. The browser ignores it.",`/* Main title */\nh1 { color: purple; } /* short note */`]],
    q:"Which is a CSS comment?",a:["/* note */","// note","<!-- note -->"],x:"Comment out the colour rule."},
  {t:"Errors",s:[["Missing semicolon","Without the semicolon, both declarations here are ignored.",`p {\n  color: red\n  background-color: yellow;\n}`],["Misspelled property","The browser skips what it does not know.",`p {\n  colr: blue;\n  font-size: 20px;\n}`],["Tips","Close every brace, test often, and use a CSS validator.",""]],
    q:"What happens to an unknown property?",a:["It is ignored","The page stops","It turns red"],x:"Fix both broken examples."},
  {t:"Colors",s:[["Color names","CSS has many named colors.",""],["Text, background and border","The same color values work for all three.",`h1 { background-color: teal; color: white; }\np { color: chocolate; }\n#note { border: 2px solid orchid; }`]],names:1,
    q:"Which is a color name?",a:["tomato","rgb","hex"],x:"Use a different color on each line.",
    c:{steps:["Set the <b>h1</b> color to <b>tomato</b>","Set the <b>p</b> color to <b>#1e90ff</b>"],checks:[["h1","color","rgb(255, 99, 71)"],["p","color","rgb(30, 144, 255)"]]}},
  {t:"RGB Colors",s:[["rgb(red, green, blue)","Each number runs from 0 to 255. A fourth value from 0 to 1 sets opacity.",`h1 { background-color: rgb(4, 170, 109); }\np { background-color: rgba(255, 165, 0, 0.4); }`]],mix:"rgb",
    q:"Which is pure red?",a:["rgb(255, 0, 0)","rgb(0, 255, 0)","rgb(0, 0, 255)"],x:"Mix your own purple."},
  {t:"HEX Colors",s:[["#rrggbb","Two hex digits each for red, green and blue, from 00 to ff. #fc0 is short for #ffcc00.",`h1 { color: #6a5acd; }\np { background-color: #fc0; }`]],
    q:"Which is white?",a:["#ffffff","#000000","#ff0000"],x:"Write a shade of grey."},
  {t:"HSL Colors",s:[["hsl(hue, saturation, lightness)","Hue is an angle from 0 to 360. Saturation and lightness are percentages.",`h1 { color: hsl(150, 90%, 30%); }\np { background-color: hsl(40, 100%, 80%); }`]],mix:"hsl",
    q:"What does 0% lightness give?",a:["Black","White","Grey"],x:"Change only the hue and watch."},
  {t:"Backgrounds",s:[["background-color","Sets the color behind an element.",`body { background-color: lavender; }\nh1 { background-color: gold; }`]],
    q:"Which property sets a green background?",a:["background-color","color","bg-color"],x:"Color each paragraph differently.",
    c:{steps:["Set the <b>body</b> background to <b>lightblue</b>"],checks:[["body","backgroundColor","rgb(173, 216, 230)"]]}},
  {t:"Background Images",s:[["Image and repeat","background-image adds a picture or gradient. Images repeat unless you change background-repeat.",`body {\n  background-image: radial-gradient(circle, #04aa6d 20%, transparent 22%);\n  background-size: 40px 40px;\n  background-repeat: repeat-x;\n}`],["Shorthand","background sets several of these at once. background-attachment: fixed keeps the image still while you scroll.",`body { background: #fff8e1 linear-gradient(#ffd54f, transparent) no-repeat; }`]],
    q:"Which value repeats an image only sideways?",a:["repeat-x","repeat-y","no-repeat"],x:"Try repeat-y."},
  {t:"Borders",s:[["Style, width and color","A border needs a style to show.",`h1 { border: 2px solid black; }\n.intro { border-bottom: 4px solid red; }\n#note { border: 3px dashed teal; border-radius: 12px; }`]],
    q:"Which property rounds corners?",a:["border-radius","border-style","border-round"],x:"Give each side of h1 its own color."},
  {t:"Margins",s:[["Space outside","margin is the space outside the border. auto centres a block that has a width.",`p { border: 1px solid; margin: 30px 10px; }\n.intro { width: 200px; margin-left: auto; margin-right: auto; }`]],
    q:"Where is margin?",a:["Outside the border","Inside the border","Inside the text"],x:"Set a different margin on each side.",
    c:{steps:["Give <b>#note</b> a left margin of <b>50px</b>"],checks:[["#note","marginLeft","50px"]]}},
  {t:"Padding",s:[["Space inside","padding is the space between the content and the border.",`p { border: 1px solid; padding: 25px 10px; }`]],
    q:"Padding is the space between content and...",a:["border","margin","page"],x:"Use padding-left only."},
  {t:"Height and Width",s:[["Sizing","width and height size the content area. max-width stops a box from getting too wide.",`p { border: 1px solid green; height: 70px; width: 100%; }\nh1 { max-width: 220px; background: khaki; }`]],
    q:"Which property limits how wide a box grows?",a:["max-width","min-height","height"],x:"Make the paragraphs half as wide."},
  {t:"Box Model",s:[["Four layers","Every element is a box: content, then padding, border and margin.",`p {\n  width: 160px;\n  padding: 15px;\n  border: 5px solid teal;\n  margin: 20px;\n}`]],box:1,
    q:"Which layer is outermost?",a:["Margin","Border","Padding"],x:"With box-sizing: content-box, work out the paragraph's total width."},
  {t:"Outline",s:[["Outline","An outline is drawn outside the border and takes no extra space. It has its own style, width, color and offset.",`p {\n  border: 2px solid black;\n  outline: 5px solid #04aa6d;\n  outline-offset: 3px;\n  margin: 20px;\n}`]],
    q:"Where is an outline drawn?",a:["Outside the border","Inside the padding","Under the text"],x:"Change the outline to dotted."}
  ];
  const KEY = "done-css";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const save = i => { try { localStorage.setItem(KEY, JSON.stringify([...new Set([...read(), i])])); } catch (e) {} };
  const shuffle = a => [...a].sort(() => Math.random() - .5);
  const paint = c => esc(c).replace(/(\/\*[\s\S]*?\*\/)|([^{}\n;\/]+)(?=\{)|([\w-]+)(\s*:\s*)([^;{}\n]+)/g,
    (m, com, sel, prop, colon, val) => com ? `<i>${com}</i>` : sel ? `<b>${sel}</b>` : `<u>${prop}</u>${colon}<em>${val}</em>`);
  const doc = (css, page) => `<style>${css}</style>${page || PAGE}`;

  document.head.insertAdjacentHTML("beforeend", `<style>
#app .hx-example pre em{color:#1565c0;font-style:normal}
#app .cx-strip{color:#fff;text-align:center;padding:20px;text-shadow:0 1px 2px #000}
#app .cx-mix{text-align:center;margin:16px 0}#app .cx-mix input{display:block;width:100%;max-width:320px;margin:4px auto 14px}
#app .cx-swatch{padding:28px;color:#fff;font-family:monospace;text-shadow:0 1px 3px #000}
#app .cx-box{text-align:center;padding:18px;background:#fbe3c2;margin:16px 0}#app .cx-box div{padding:18px}
#app .cx-chips button{margin:4px;padding:8px 14px;border:0;border-radius:6px;background:#56607a;color:#fff;cursor:pointer}
#app .cx-tabs button{display:block;width:100%;margin:4px 0;padding:10px;border:1px solid #ccd;border-radius:5px;background:#f1f1f1;cursor:pointer}
</style>`);

  const bar = `<nav class="hx-bar" aria-label="Courses"><a href="#html">HTML</a><a href="#css" class="on">CSS</a><a href="#c">C</a><a href="#tutorials">All courses</a></nav>`;
  const pager = (p, pt, n, nt) => `<div class="hx-pager"><a class="hx-prev" href="${p}">❮ ${pt}</a><a class="hx-next" href="${n}">${nt} ❯</a></div>`;
  const example = (css, page) => `<div class="hx-example"><h3>Example</h3><pre>${css ? paint(css) : esc(page)}</pre><button type="button" class="hx-try">Try it Yourself »</button></div>`;

  function editor(box, value, render) {
    box.insertAdjacentHTML("beforeend", `<div class="hx-editor"><label>Edit the code<textarea spellcheck="false" autocapitalize="off" rows="8"></textarea></label><button type="button" class="hx-run">Run ▶</button><iframe title="Result" sandbox="allow-same-origin"></iframe></div>`);
    const area = box.querySelector("textarea"), frame = box.querySelector("iframe");
    area.value = value;
    const run = () => frame.srcdoc = render(area.value);
    box.querySelector(".hx-run").onclick = run;
    run();
    return frame;
  }
  function wireExamples(list) {
    app.querySelectorAll(".hx-try").forEach((b, n) => b.onclick = () => {
      const [css, page] = list[n];
      b.hidden = true;
      editor(b.parentElement, css || page, v => css ? doc(v, page) : v);
    });
  }
  const exercise = (q, a) => `<div class="hx-exercise"><h2>Exercise</h2><p>${esc(q)}</p>${shuffle(a).map(o => `<label><input type="radio" name="ex" value="${a.indexOf(o)}"> <span>${esc(o)}</span></label>`).join("")}<button type="button" class="hx-submit">Submit Answer »</button><p class="hx-msg" role="status"></p></div>`;

  function mixer(type) {
    const host = app.querySelector("#mix");
    const set = type === "rgb" ? [["Red", 255, 4], ["Green", 255, 170], ["Blue", 255, 109]] : [["Hue", 360, 150], ["Saturation", 100, 90], ["Lightness", 100, 35]];
    host.innerHTML = `<div class="cx-swatch"></div>${set.map(([n, max, v]) => `<label>${n}: <output>${v}</output><input type="range" max="${max}" value="${v}"></label>`).join("")}`;
    const draw = () => {
      const v = [...host.querySelectorAll("input")].map((x, k) => (host.querySelectorAll("output")[k].textContent = x.value));
      const c = type === "rgb" ? `rgb(${v.join(", ")})` : `hsl(${v[0]}, ${v[1]}%, ${v[2]}%)`;
      const s = host.querySelector(".cx-swatch");
      s.style.background = s.textContent = c;
    };
    host.oninput = draw;
    draw();
  }

  function lesson(i) {
    const l = L[i], last = i === L.length - 1;
    const nav = pager(i ? `#css-${i}` : "#css", "Previous", last ? "#css" : `#css-${i + 2}`, last ? "Finish" : "Next");
    const names = l.names ? ["Tomato", "Orange", "DodgerBlue", "MediumSeaGreen", "SlateBlue", "Gray"].map(c => `<div class="cx-strip" style="background:${c}">${c}</div>`).join("") : "";
    app.innerHTML = `${bar}<h1>CSS ${l.t}</h1>${nav}
      ${l.s.map(([h, text, css, page], k) => `<h2>${h}</h2><div>${text}</div>${l.names && !k ? names : ""}${css || page ? example(css, page) : ""}`).join("")}
      ${l.mix ? `<h2>Mix a color</h2><div class="cx-mix" id="mix"></div>` : ""}
      ${l.box ? `<div class="cx-box">Margin<div style="background:#fddc9a">Border<div style="background:#c5d99a">Padding<div style="background:#9bc4cf">Content</div></div></div></div>` : ""}
      ${l.demo ? `<h2>One page, three styles</h2><p>The HTML stays the same. Only the CSS changes.</p><div class="cx-tabs"><button type="button">Forest</button><button type="button">Night</button><button type="button">No style sheet</button></div><iframe id="demo" title="Style demo" sandbox></iframe>` : ""}
      ${l.c ? `<h2>Code Challenge</h2><ol>${l.c.steps.map(s => `<li>${s}</li>`).join("")}</ol><div class="hx-example" id="challenge"><button type="button" class="hx-run" id="start">Start challenge</button></div>` : ""}
      ${exercise(l.q, l.a)}<h2>Your turn</h2><p>${l.x}</p>${nav}`;
    wireExamples(l.s.filter(s => s[2] || s[3]).map(s => [s[2], s[3]]));
    app.querySelector(".hx-submit").onclick = () => {
      const pick = app.querySelector("input[name=ex]:checked"), msg = app.querySelector(".hx-msg");
      if (!pick) { msg.textContent = "Choose an answer first."; return; }
      if (pick.value === "0") save(i);
      msg.textContent = pick.value === "0" ? "Correct. Well done." : "Not yet. Try another answer.";
    };
    if (l.mix) mixer(l.mix);
    if (l.demo) {
      const styles = ["body{background:#eef7f1;font-family:sans-serif}h1{background:#067a4e;color:#fff;padding:14px}", "body{background:#17212b;color:#eee;font-family:serif;text-align:center}h1{color:gold}", ""];
      const show_ = n => app.querySelector("#demo").srcdoc = doc(styles[n]);
      app.querySelectorAll(".cx-tabs button").forEach((b, n) => b.onclick = () => show_(n));
      show_(0);
    }
    if (l.c) app.querySelector("#start").onclick = e => {
      const box = app.querySelector("#challenge");
      e.target.remove();
      const frame = editor(box, "/* Write your CSS here */\n", v => doc(v));
      box.insertAdjacentHTML("beforeend", `<button type="button" class="hx-submit">Check</button><p role="status"></p>`);
      box.querySelector(".hx-submit").onclick = () => {
        frame.onload = () => {
          const d = frame.contentDocument;
          const ok = l.c.checks.every(([sel, prop, want]) => [...d.querySelectorAll(sel)].every(el => frame.contentWindow.getComputedStyle(el)[prop] === want));
          box.querySelector("[role=status]").textContent = ok ? "All steps passed. Well done." : "Not yet. Check each step again.";
          frame.onload = null;
        };
        frame.srcdoc = doc(box.querySelector("textarea").value);
      };
    };
  }

  function quiz() {
    const qs = L.map(l => ({ q: l.q, right: l.a[0], opts: shuffle(l.a) }));
    app.innerHTML = `${bar}<h1>CSS Quiz</h1>${qs.map((x, n) => `<fieldset><legend>${n + 1}. ${esc(x.q)}</legend>${x.opts.map((o, k) => `<label><input type="radio" name="q${n}" value="${k}"> ${esc(o)}</label>`).join("")}</fieldset>`).join("")}<button type="button" class="hx-submit">Check my score</button><p class="hx-msg" role="status"></p><p><a href="#tutorials">All courses</a></p>`;
    app.querySelector(".hx-submit").onclick = () => {
      const picks = qs.map((x, n) => app.querySelector(`input[name=q${n}]:checked`)), left = picks.filter(p => !p).length;
      app.querySelector(".hx-msg").textContent = left ? `Answer the remaining ${left} first.` : `You scored ${qs.filter((x, n) => x.opts[picks[n].value] === x.right).length} of ${qs.length}.`;
    };
    scrollTo(0, 0);
  }

  function intro() {
    const done = read(), first = L[0].s[0][2];
    app.innerHTML = `${bar}<h1>CSS Tutorial</h1>${pager("#tutorials", "Home", "#css-1", "Next")}
      <div class="hx-card"><h2>Learn CSS</h2><p>CSS decides how your web pages look: colors, spacing and layout.</p><p>Start with one rule and build up lesson by lesson.</p><a class="hx-green" href="#css-1">Learn CSS now ❯</a></div>
      <h2>Examples in every lesson</h2><p>Edit the code and see the result on the same page.</p>${example(first)}
      <h2>CSS Lessons</h2><p>${done.length} of ${L.length} exercises passed</p><progress value="${done.length}" max="${L.length}" aria-label="Course progress"></progress>
      <div class="hx-list">${L.map((l, n) => `<a href="#css-${n + 1}">${n + 1}. CSS ${l.t}${done.includes(n) ? " ✓" : ""}</a>`).join("")}</div>
      <div class="hx-exercise"><h2>Exercise</h2><p>Tap the property that makes a div background green.</p><p><code>div { <span id="blank">_______</span>: green; }</code></p><div class="cx-chips">${shuffle(["bg-color", "color", "opacity", "background-color"]).map(w => `<button type="button">${w}</button>`).join("")}</div><button type="button" class="hx-submit">Submit Answer »</button><p class="hx-msg" role="status"></p></div>
      <h2>CSS Quiz</h2><p>Test what you know.</p><button type="button" class="hx-quiz">Start CSS Quiz!</button>
      <h2>CSS References</h2><div class="hx-list"><a href="https://developer.mozilla.org/en-US/docs/Web/CSS" target="_blank" rel="noopener">CSS reference on MDN ↗</a><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics" target="_blank" rel="noopener">More CSS practice on MDN ↗</a></div>`;
    wireExamples([[first]]);
    const blank = app.querySelector("#blank");
    app.querySelectorAll(".cx-chips button").forEach(b => b.onclick = () => blank.textContent = b.textContent);
    app.querySelector(".hx-exercise .hx-submit").onclick = () => app.querySelector(".hx-msg").textContent = blank.textContent === "background-color" ? "Correct. Well done." : "Not yet. Try another property.";
    app.querySelector(".hx-quiz").onclick = quiz;
  }

  // Point the CSS course cards at this tutorial
  courses.forEach(c => { if (c[0] === "CSS") { c[1] = "#css"; c[2] = `${L.length} lessons with live results`; } });
  const relink = () => app.querySelectorAll('.topic-card[data-topic^="css"]').forEach(a => {
    a.href = "#css"; a.removeAttribute("target"); a.querySelector("small").textContent = "Style your web pages";
  });
  const home = window.showHome;
  window.showHome = () => { home(); relink(); };
  searchIndex.push(...L.map((l, i) => ({ title: "CSS " + l.t, course: "CSS", url: `#css-${i + 1}`, text: [l.t, ...l.s.flat(), l.q].join(" ").toLowerCase() })));

  const route = window.show;
  window.show = () => {
    const m = location.hash.match(/^#css(?:-([1-9]\d*))?$/);
    if (m && (!m[1] || L[m[1] - 1])) { scrollTo(0, 0); m[1] ? lesson(m[1] - 1) : intro(); return; }
    route();
    relink();
    if (location.hash === "#dashboard") {
      const n = read().length;
      app.querySelector(".dashboard-grid").insertAdjacentHTML("beforeend", `<div class="dashboard-card"><h2>CSS</h2><p>${n} of ${L.length} exercises passed</p><progress value="${n}" max="${L.length}" aria-label="CSS progress"></progress><p><a href="#css">Open CSS</a></p></div>`);
    }
  };
  relink();
  if (/^#(css|dashboard|practice)/.test(location.hash)) { show(); updatePage(); }
})();
