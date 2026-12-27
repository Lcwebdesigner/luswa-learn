// JavaScript and Python tutorials. Load after css-ui.js.
(() => {
  const JS = [["Introduction", "JavaScript makes web pages react and change. It runs in the browser.", "console.log(\"Hello from JavaScript\");\ndocument.body.innerHTML += \"<h1>I was added by code<\/h1>\";", "What does JavaScript add to a page?", ["Behaviour", "Only colors", "Only headings"], "Change the message."], ["Where To", "Put code in a &lt;script&gt; element, or in a .js file linked with &lt;script src=\"app.js\"&gt;&lt;/script&gt;.", "// This code would live in app.js\nconsole.log(\"Loaded\");", "Which element holds JavaScript?", ["script", "js", "code"], "Add a second message."], ["Output", "console.log() writes to the console. textContent changes the text of an element.", "const p = document.createElement(\"p\");\np.textContent = \"Shown on the page\";\ndocument.body.append(p);\nconsole.log(5 + 3);", "Which writes to the console?", ["console.log()", "print()", "echo()"], "Log your name."], ["Variables", "Use const for a value you will not reassign and let for one you will.", "const name = \"Amina\";\nlet score = 10;\nscore = score + 5;\nconsole.log(name, score);", "Which can be reassigned?", ["let", "const", "neither"], "Add 1 to score again."], ["Data Types", "Common types are string, number, boolean, object and undefined. typeof tells you which.", "console.log(typeof \"hi\");\nconsole.log(typeof 42);\nconsole.log(typeof true);", "What is typeof 42?", ["number", "string", "integer"], "Check the type of an array."], ["Operators", "+ - * / % do math. === compares value and type.", "console.log(17 % 5);\nconsole.log(5 === 5);\nconsole.log(\"5\" === 5);", "What is \"5\" === 5?", ["false", "true", "5"], "Try the ** operator."], ["Conditions", "if runs code when a condition is true. else handles the rest.", "const marks = 72;\nif (marks >= 50) {\n  console.log(\"Pass\");\n} else {\n  console.log(\"Try again\");\n}", "Which handles the false case?", ["else", "for", "then"], "Add an else if for 80 and above."], ["Loops", "A for loop repeats code. for...of walks through a list.", "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}\nfor (const fruit of [\"mango\", \"banana\"]) {\n  console.log(fruit);\n}", "How many times does i from 1 to 3 run?", ["3", "2", "4"], "Count from 10 down to 1."], ["Functions", "A function is reusable code. return sends a value back.", "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));", "What does return do?", ["Sends a value back", "Prints it", "Repeats it"], "Write a multiply function."], ["Strings", "Strings have a length and methods. Backticks let you insert values.", "const city = \"Nairobi\";\nconsole.log(city.length);\nconsole.log(city.toUpperCase());\nconsole.log(`I live in ${city}`);", "Which gives the number of characters?", ["length", "size()", "count"], "Use toLowerCase()."], ["Arrays", "An array is an ordered list. Counting starts at 0.", "const list = [\"a\", \"b\"];\nlist.push(\"c\");\nconsole.log(list[0]);\nconsole.log(list.length);", "What is the first index?", ["0", "1", "-1"], "Print the last item."], ["Objects", "An object groups named values.", "const student = { name: \"Brian\", age: 20 };\nstudent.age++;\nconsole.log(student.name, student.age);", "How do you read the name?", ["student.name", "student->name", "student#name"], "Add a course property."], ["DOM", "The DOM is the page as objects. querySelector finds an element.", "document.body.innerHTML += '<p id=\"msg\">Old text<\/p>';\ndocument.querySelector(\"#msg\").textContent = \"New text\";", "Which finds an element?", ["querySelector", "findTag", "getStyle"], "Change the text color with .style.color."], ["Events", "Code can run when something happens, such as a click.", "const button = document.createElement(\"button\");\nbutton.textContent = \"Click me\";\nbutton.addEventListener(\"click\", () => console.log(\"Clicked\"));\ndocument.body.append(button);", "Which method waits for a click?", ["addEventListener", "onWait", "listenNow"], "Count the clicks."]];
  const PY = [["Introduction", "Python is a readable language used for web, data and automation.", "print(\"Hello from Python\")", "Which function shows text?", ["print()", "echo()", "console.log()"], "Print your name."], ["Syntax", "Python uses indentation (spaces) to group code.", "if 5 > 2:\n    print(\"Five is bigger\")", "What groups a block?", ["Indentation", "Curly braces", "Semicolons"], "Add a second indented line."], ["Comments", "A comment starts with #.", "# This line is ignored\nprint(\"Only this runs\")  # so is this", "Which starts a comment?", ["#", "//", "<!--"], "Comment out the print."], ["Variables", "A variable is created when you assign it.", "name = \"Amina\"\nage = 20\nprint(name, age)", "How do you assign 5 to x?", ["x = 5", "int x = 5", "x == 5"], "Add a city variable."], ["Data Types", "Common types are str, int, float, bool, list and dict.", "print(type(\"hi\").__name__)\nprint(type(7).__name__)\nprint(type(2.5).__name__)", "What type is 2.5?", ["float", "int", "str"], "Check the type of True."], ["Operators", "// is whole-number division, % the remainder and ** a power.", "print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)", "What is 7 // 2?", ["3", "3.5", "1"], "Work out 10 % 4."], ["Strings", "Strings can be measured, changed and formatted with f-strings.", "city = \"Nairobi\"\nprint(len(city))\nprint(city.upper())\nprint(f\"I live in {city}\")", "Which gives the length?", ["len()", "size()", "count"], "Use lower()."], ["Conditions", "Use if, elif and else.", "marks = 72\nif marks >= 80:\n    print(\"Excellent\")\nelif marks >= 50:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")", "What is else-if called?", ["elif", "elseif", "elsif"], "Change marks to 30."], ["Loops", "for walks through items. while repeats as long as a condition holds.", "for i in range(1, 4):\n    print(i)\nn = 2\nwhile n > 0:\n    print(\"n is\", n)\n    n -= 1", "What does range(1, 4) give?", ["1, 2, 3", "1 to 4", "0 to 4"], "Count to 10."], ["Functions", "Define a function with def.", "def add(a, b):\n    return a + b\n\nprint(add(2, 3))", "Which keyword defines a function?", ["def", "function", "func"], "Write a multiply function."], ["Lists", "A list is ordered and can change.", "fruit = [\"mango\", \"banana\"]\nfruit.append(\"apple\")\nprint(fruit[0])\nprint(len(fruit))", "Which adds an item?", ["append()", "push()", "add()"], "Print the last item with -1."], ["Dictionaries", "A dictionary stores key and value pairs.", "student = {\"name\": \"Brian\", \"age\": 20}\nstudent[\"age\"] += 1\nprint(student[\"name\"], student[\"age\"])", "Which brackets make a dictionary?", ["{ }", "[ ]", "( )"], "Add a course key."], ["Errors", "try and except let a program handle a problem.", "try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")", "Which block handles the error?", ["except", "catch", "error"], "Divide by 2 instead."], ["Classes", "A class is a plan for making objects.", "class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        print(self.name, \"says woof\")\n\nDog(\"Simba\").speak()", "Which method sets up a new object?", ["__init__", "start", "new"], "Add an age."]];
  const OUT = ["Hello from Python", "Five is bigger", "Only this runs", "Amina 20", "str\nint\nfloat", "3.5\n3\n1\n8", "7\nNAIROBI\nI live in Nairobi", "Pass", "1\n2\n3\nn is 2\nn is 1", "5", "mango\n3", "Brian 21", "Cannot divide by zero", "Simba says woof"];
  const C = {
    js: { name: "JavaScript", data: JS, about: "JavaScript makes web pages respond to people: clicks, forms, updates and more.", ref: ["JavaScript on MDN", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"] },
    py: { name: "Python", data: PY, about: "Python reads almost like English and is used for websites, data and automation.", ref: ["Official Python tutorial", "https://docs.python.org/3/tutorial/"] }
  };
  // Challenges: lesson index -> [step, expected output line]
  const CH = { 3: ["Make a variable <b>total</b> equal to 12 and log it", "12"], 8: ["Write a function and log <b>4 times 5</b>", "20"], 10: ["Log the length of an array with <b>three</b> items", "3"] };
  const shuffle = a => [...a].sort(() => Math.random() - .5);
  const read = k => { try { return JSON.parse(localStorage.getItem("done-" + k)) || []; } catch (e) { return []; } };
  const save = (k, i) => { try { localStorage.setItem("done-" + k, JSON.stringify([...new Set([...read(k), i])])); } catch (e) {} };
  const paint = c => esc(c).replace(/((?:\/\/|#)[^\n]*(?=\n|$))|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|\b(const|let|function|return|if|else|elif|for|of|in|while|def|class|try|except|typeof)\b/g,
    (m, com, str, key) => com ? `<i>${com}</i>` : str ? `<em>${str}</em>` : `<b>${key}</b>`);
  // Runs JavaScript in a sandboxed frame and shows console.log output there
  const page = code => `<body style="font-family:sans-serif"><pre id="log"></pre><script>
const say = t => { document.getElementById("log").textContent += t + "\\n"; parent.postMessage({ luswaLog: t }, "*"); };
console.log = (...a) => say(a.join(" "));
window.onerror = m => say("Error: " + m);
<\/script><script>${code.replace(/<\/script/gi, "<\\/script")}<\/script>`;

  const bar = on => `<nav class="hx-bar" aria-label="Courses">${[["html", "HTML"], ["css", "CSS"], ["js", "JavaScript"], ["py", "Python"], ["c", "C"], ["tutorials", "All courses"]].map(([h, n]) => `<a href="#${h}"${h === on ? ' class="on"' : ""}>${n}</a>`).join("")}</nav>`;
  const pager = (p, pt, n, nt) => `<div class="hx-pager"><a class="hx-prev" href="${p}">❮ ${pt}</a><a class="hx-next" href="${n}">${nt} ❯</a></div>`;
  const example = (k, l) => `<div class="hx-example"><h3>Example</h3><pre>${paint(l[2])}</pre>${k === "js"
    ? `<button type="button" class="hx-try">Try it Yourself »</button>`
    : `<h3>Output</h3><pre>${esc(OUT[C.py.data.indexOf(l)])}</pre><a class="hx-green" href="https://www.programiz.com/python-programming/online-compiler/" target="_blank" rel="noopener">Try it Yourself » ↗</a>`}</div>`;

  function editor(box, value) {
    box.insertAdjacentHTML("beforeend", `<div class="hx-editor"><label>Edit the code<textarea spellcheck="false" autocapitalize="off" autocomplete="off" rows="8"></textarea></label><button type="button" class="hx-run">Run ▶</button><iframe title="Result" sandbox="allow-scripts"></iframe></div>`);
    const area = box.querySelector("textarea"), frame = box.querySelector("iframe");
    area.value = value;
    box.querySelector(".hx-run").onclick = () => frame.srcdoc = page(area.value);
    frame.srcdoc = page(value);
    return frame;
  }
  const wire = l => {
    const b = app.querySelector(".hx-try");
    if (b) b.onclick = () => { b.hidden = true; editor(b.parentElement, l[2]); };
  };

  let listener;
  function lesson(k, i) {
    const c = C[k], l = c.data[i], last = i === c.data.length - 1, ch = k === "js" && CH[i];
    const nav = pager(i ? `#${k}-${i}` : `#${k}`, "Previous", last ? `#${k}` : `#${k}-${i + 2}`, last ? "Finish" : "Next");
    app.innerHTML = `${bar(k)}<h1>${c.name} ${l[0]}</h1>${nav}<p>${l[1]}</p>${example(k, l)}
      ${ch ? `<h2>Code Challenge</h2><p>${ch[0]}.</p><div class="hx-example" id="challenge"><button type="button" class="hx-run" id="start">Start challenge</button></div>` : ""}
      <div class="hx-exercise"><h2>Exercise</h2><p>${esc(l[3])}</p>${shuffle(l[4]).map(o => `<label><input type="radio" name="ex" value="${l[4].indexOf(o)}"> <span>${esc(o)}</span></label>`).join("")}<button type="button" class="hx-submit">Submit Answer »</button><p class="hx-msg" role="status"></p></div>
      <h2>Your turn</h2><p>${esc(l[5])}</p>${nav}`;
    wire(l);
    app.querySelector(".hx-exercise .hx-submit").onclick = () => {
      const pick = app.querySelector("input[name=ex]:checked"), msg = app.querySelector(".hx-msg");
      if (!pick) { msg.textContent = "Choose an answer first."; return; }
      if (pick.value === "0") save(k, i);
      msg.textContent = pick.value === "0" ? "Correct. Well done." : "Not yet. Try another answer.";
    };
    if (ch) app.querySelector("#start").onclick = e => {
      const box = app.querySelector("#challenge");
      e.target.remove();
      const frame = editor(box, "// Write your code here\n");
      box.insertAdjacentHTML("beforeend", `<button type="button" class="hx-submit">Check</button><p role="status"></p>`);
      const status = box.querySelector("[role=status]");
      box.querySelector(".hx-submit").onclick = () => {
        removeEventListener("message", listener);
        status.textContent = "Not yet. Check the step again.";
        listener = m => { if (m.source === frame.contentWindow && m.data && m.data.luswaLog === ch[1]) status.textContent = "Passed. Well done."; };
        addEventListener("message", listener);
        frame.srcdoc = page(box.querySelector("textarea").value);
      };
    };
  }

  function quiz(k) {
    const c = C[k], qs = c.data.map(l => ({ q: l[3], right: l[4][0], opts: shuffle(l[4]) }));
    app.innerHTML = `${bar(k)}<h1>${c.name} Quiz</h1>${qs.map((x, n) => `<fieldset><legend>${n + 1}. ${esc(x.q)}</legend>${x.opts.map((o, j) => `<label><input type="radio" name="q${n}" value="${j}"> ${esc(o)}</label>`).join("")}</fieldset>`).join("")}<button type="button" class="hx-submit">Check my score</button><p class="hx-msg" role="status"></p>`;
    app.querySelector(".hx-submit").onclick = () => {
      const picks = qs.map((x, n) => app.querySelector(`input[name=q${n}]:checked`)), left = picks.filter(p => !p).length;
      app.querySelector(".hx-msg").textContent = left ? `Answer the remaining ${left} first.` : `You scored ${qs.filter((x, n) => x.opts[picks[n].value] === x.right).length} of ${qs.length}.`;
    };
    scrollTo(0, 0);
  }

  function intro(k) {
    const c = C[k], done = read(k), first = c.data[0];
    app.innerHTML = `${bar(k)}<h1>${c.name} Tutorial</h1>${pager("#tutorials", "Home", `#${k}-1`, "Next")}
      <div class="hx-card"><h2>Learn ${c.name}</h2><p>${c.about}</p><a class="hx-green" href="#${k}-1">Learn ${c.name} now ❯</a></div>
      <h2>Learning by Examples</h2>${example(k, first)}
      <h2>${c.name} Lessons</h2><p>${done.length} of ${c.data.length} exercises passed</p><progress value="${done.length}" max="${c.data.length}" aria-label="Course progress"></progress>
      <div class="hx-list">${c.data.map((l, n) => `<a href="#${k}-${n + 1}">${n + 1}. ${c.name} ${l[0]}${done.includes(n) ? " ✓" : ""}</a>`).join("")}</div>
      <h2>${c.name} Quiz</h2><p>Test what you know.</p><button type="button" class="hx-quiz">Start ${c.name} Quiz!</button>
      <h2>${c.name} References</h2><div class="hx-list"><a href="${c.ref[1]}" target="_blank" rel="noopener">${c.ref[0]} ↗</a></div>`;
    wire(first);
    app.querySelector(".hx-quiz").onclick = () => quiz(k);
  }

  document.head.insertAdjacentHTML("beforeend", `<style>#app .hx-example pre em{color:#1565c0;font-style:normal}#app .hx-example pre b{color:#a52a5a}</style>`);
  Object.entries(C).forEach(([k, c]) => {
    courses.forEach(x => { if (x[0] === c.name) { x[1] = "#" + k; x[2] = `${c.data.length} lessons`; } });
    searchIndex.push(...c.data.map((l, i) => ({ title: `${c.name} ${l[0]}`, course: c.name, url: `#${k}-${i + 1}`, text: [l[0], l[1], l[2], l[3]].join(" ").toLowerCase() })));
  });
  const relink = () => {
    Object.entries(C).forEach(([k, c]) => app.querySelectorAll(`.topic-card[data-topic^="${c.name.toLowerCase()}"]`).forEach(a => {
      a.href = "#" + k; a.removeAttribute("target"); a.querySelector("small").textContent = `${c.data.length} lessons`;
    }));
    // Add the new courses to the HTML and CSS course bars
    const nav = app.querySelector(".hx-bar");
    if (nav && !nav.querySelector('[href="#js"]')) nav.querySelector('[href="#c"]').insertAdjacentHTML("beforebegin", `<a href="#js">JavaScript</a><a href="#py">Python</a>`);
  };
  const home = window.showHome;
  window.showHome = () => { home(); relink(); };
  const route = window.show;
  window.show = () => {
    const m = location.hash.match(/^#(js|py)(?:-([1-9]\d*))?$/);
    if (m && (!m[2] || C[m[1]].data[m[2] - 1])) { scrollTo(0, 0); m[2] ? lesson(m[1], m[2] - 1) : intro(m[1]); return; }
    route();
    relink();
    if (location.hash === "#dashboard") Object.entries(C).forEach(([k, c]) => app.querySelector(".dashboard-grid").insertAdjacentHTML("beforeend", `<div class="dashboard-card"><h2>${c.name}</h2><p>${read(k).length} of ${c.data.length} exercises passed</p><progress value="${read(k).length}" max="${c.data.length}" aria-label="${c.name} progress"></progress><p><a href="#${k}">Open ${c.name}</a></p></div>`));
  };
  show(); updatePage();
})();
