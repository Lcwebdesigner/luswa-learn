// Sign up, log in, final exams and certificates (Supabase)
(() => {
  const NAMES = { c: "C Programming", html: "HTML", css: "CSS", js: "JavaScript", py: "Python" };
  const TOTAL = { c: ["done", 11], html: ["done-html2", 14], css: ["done-css", 18], js: ["done-js", 14], py: ["done-py", 14] };
  const passed = k => { try { return (JSON.parse(localStorage.getItem(TOTAL[k][0])) || []).length; } catch (e) { return 0; } };
  const ready = k => passed(k) >= TOTAL[k][1];
  const safe = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const cfg = window.LUSWA || {};
  let client, recovering = false;

  function db() {
    if (!client) client = new Promise((ok, no) => {
      const make = () => {
        const c = window.supabase.createClient(cfg.url, cfg.key);
        c.auth.onAuthStateChange(ev => { if (ev === "PASSWORD_RECOVERY") { recovering = true; setTimeout(() => { location.hash = "account"; account(); }); } });
        ok(c);
      };
      if (window.supabase) return make();
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      s.onload = make;
      s.onerror = () => { client = null; no(new Error("Could not connect. Check your internet and reload.")); };
      document.head.append(s);
    });
    return client;
  }
  const call = async (fn, args) => { const { data, error } = await (await db()).rpc(fn, args); if (error) throw error; return data; };
  const user = async () => (await (await db()).auth.getSession()).data.session?.user;
  const view = html => { app.innerHTML = html; scrollTo(0, 0); };
  const fail = e => view(`<h1>Something went wrong</h1><p>${safe(e.message)}</p><p><a href="#account">My account</a></p>`);
  const closed = () => view(`<h1>Accounts</h1><p>Accounts and certificates are opening soon. Keep learning!</p><p><a href="#dashboard">My progress</a></p>`);

  async function account(next) {
    const c = await db(), u = await user();
    if (recovering) {
      view(`<h1>New password</h1><form class="ac"><label>Password<input name="password" type="password" minlength="8" required></label><button>Save</button><p role="status"></p></form>`);
      app.querySelector("form").onsubmit = async e => {
        e.preventDefault();
        const { error } = await c.auth.updateUser({ password: e.target.password.value });
        if (error) { app.querySelector("[role=status]").textContent = error.message; return; }
        recovering = false; account();
      };
      return;
    }
    if (u) {
      const certs = await call("my_certificates");
      view(`<h1>My account</h1><p>${safe(u.user_metadata?.full_name || u.email)}</p><h2>Final exams</h2><div class="ac-list">${Object.keys(NAMES).map(k => {
        const cert = certs.find(x => x.course === k);
        const n = Math.min(passed(k), TOTAL[k][1]);
        const [cls, href, note, tag] = cert ? ["done", `cert-${cert.code}`, "Certificate earned", "View"]
          : ready(k) ? ["open", `final-${k}`, "10 questions, 30 minutes", "Start"]
          : ["locked", `final-${k}`, `${n} of ${TOTAL[k][1]} exercises passed`, "Locked"];
        return `<a class="ac-item ac-${cls}" href="#${href}"><span class="ac-info"><b>${NAMES[k]}</b><small>${note}</small>${cls === "locked" ? `<progress value="${n}" max="${TOTAL[k][1]}"></progress>` : ""}</span><span class="ac-tag">${tag}</span></a>`;
      }).join("")}</div><button type="button" id="out">Log out</button>`);
      app.querySelector("#out").onclick = async () => { await c.auth.signOut(); account(); };
      return;
    }
    const up = location.hash === "#signup";
    view(`<div class="ac-box"><h1>${up ? "Create your account" : "Welcome back"}</h1>
      <p>${up ? "Sign up free to take exams and earn certificates." : "Log in to continue learning."}</p>
      <form class="ac">
      ${up ? `<label>Full name (printed on your certificate)<input name="full" autocomplete="name" maxlength="80" required></label>` : ""}
      <label>Email<input name="email" type="email" autocomplete="email" required></label>
      <label>Password${up ? " (8 or more characters)" : ""}<input name="password" type="password" autocomplete="${up ? "new-password" : "current-password"}" minlength="8" required></label>
      ${up ? `<label class="ac-agree"><input type="checkbox" name="agree" required> I have read the <a href="/privacy/">privacy notice</a>. I am 18 or older, or my parent or guardian agrees.</label>` : `<button type="button" id="reset" class="ac-link">Forgot password?</button>`}
      <button class="ac-main">${up ? "Sign up" : "Log in"}</button>
      <p role="status"></p></form>
      <p class="ac-switch">${up ? `Already have an account? <a href="#account">Log in</a>` : `New here? <a href="#signup">Create an account</a>`}</p></div>`);
    const form = app.querySelector("form"), msg = app.querySelector("[role=status]");
    form.onsubmit = async e => {
      e.preventDefault();
      const f = form.elements, email = f.email.value, password = f.password.value;
      if (up && !f.full.value.trim()) { msg.textContent = "Enter your full name."; return; }
      msg.textContent = "Please wait...";
      const { data, error } = up
        ? await c.auth.signUp({ email, password, options: { data: { full_name: f.full.value.trim() }, emailRedirectTo: location.origin + "/" } })
        : await c.auth.signInWithPassword({ email, password });
      if (error) { msg.textContent = error.message; return; }
      if (!data.session) { msg.textContent = "Check your email to confirm your account, then log in."; return; }
      next ? next() : account();
    };
    const reset = app.querySelector("#reset");
    if (reset) reset.onclick = async () => {
      const email = form.elements.email.value;
      if (!email) { msg.textContent = "Type your email first."; return; }
      const { error } = await c.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/" });
      msg.textContent = error ? error.message : "Check your email for a reset link.";
    };
  }

  async function final(k) {
    if (!ready(k)) return view(`<h1>${NAMES[k]} final exam</h1><p>Pass all ${TOTAL[k][1]} lesson exercises first. You have passed ${passed(k)}.</p><p><a href="#${k}">Go to lessons</a></p>`);
    if (!await user()) return account(() => final(k));
    view(`<h1>${NAMES[k]} final exam</h1><p>10 questions, 30 minutes. You need 7 to pass. You get 3 attempts a day.</p><button type="button" id="go">Start exam</button>`);
    app.querySelector("#go").onclick = async e => {
      e.target.disabled = true;
      try {
        const x = await call("start_exam", { p_course: k });
        view(`<h1>${NAMES[k]} final exam</h1><form>${x.questions.map((q, n) => `<fieldset><legend>${n + 1}. ${safe(q.q)}</legend>${q.options.map(o => `<label><input type="radio" name="q${q.id}" value="${safe(o)}" required> ${safe(o)}</label>`).join("")}</fieldset>`).join("")}<button>Submit exam</button><p role="status"></p></form>`);
        app.querySelector("form").onsubmit = async ev => {
          ev.preventDefault();
          const answers = Object.fromEntries(x.questions.map(q => [q.id, app.querySelector(`input[name=q${q.id}]:checked`).value]));
          try {
            const r = await call("submit_exam", { p_attempt: x.attempt, p_answers: answers });
            view(`<h1>You scored ${r.score} of 10</h1>${r.passed ? `<p>Congratulations, you passed.</p><p><a href="#cert-${r.code}">View your certificate</a></p>` : `<p>You need 7. Review the lessons and try again.</p><p><a href="#${k}">Back to lessons</a></p>`}`);
          } catch (err) { app.querySelector("[role=status]").textContent = err.message; }
        };
      } catch (err) { fail(err); }
    };
  }

  async function certificate(code) {
    const x = await call("verify_certificate", { p_code: code });
    if (!x) return view(`<h1>Certificate not found</h1><p>No certificate has the code ${safe(code)}.</p>`);
    view(`<h1>Verified certificate</h1><div class="ac-cert"><p><b>Learn with Luswa</b></p><h2>Certificate of Completion</h2><p>This certifies that</p><h3>${safe(x.name)}</h3><p>passed the <b>${NAMES[x.course]}</b> final exam with ${x.score} out of 10.</p><p>${safe(x.date)}</p><p>Code: ${safe(x.code)}<br>Verify: ${location.origin}/#cert-${safe(x.code)}</p></div><button type="button" onclick="print()">Print or save as PDF</button>`);
  }

  document.head.insertAdjacentHTML("beforeend", `<style>
#app .ac label{display:block;margin:12px 0;font-weight:600}#app .ac input:not([type=checkbox]){display:block;width:100%;box-sizing:border-box;padding:12px;border:1px solid #aabdb3;border-radius:8px;font-size:16px}
#app .ac button,#app #out,#app #go,#app .ac-cert+button,#app form>button{padding:12px 18px;margin:6px 4px 6px 0;border:0;border-radius:7px;background:#067a4e;color:#fff;font-weight:600;cursor:pointer}
#app .ac-exam{display:block;padding:14px;margin:8px 0;border-radius:8px;background:#e8eaed;color:#111;text-align:center}
#app .ac-cert{border:8px double #067a4e;background:#fff;color:#14251d;text-align:center;padding:24px 14px;margin:16px 0;overflow-wrap:anywhere}#app .ac-cert :is(h2,h3,p,b){color:#14251d}
#app .ac-box{max-width:420px;margin:0 auto}
#app .ac .ac-main{width:100%;margin:14px 0 0;padding:14px;font-size:16px}
#app .ac .ac-link{display:block;margin:0 0 0 auto;padding:6px 0;background:none;color:#067a4e}
#app .ac .ac-agree{font-weight:400;font-size:14px}
#app .ac-switch{text-align:center}#app .ac-switch a{color:#067a4e;font-weight:600}
#app .ac-list{display:grid;gap:12px;margin:16px 0 24px}
#app .ac-item{display:flex;align-items:center;gap:12px;padding:16px;border:1.5px solid rgba(128,128,128,.3);border-radius:14px;color:inherit;text-decoration:none}
#app .ac-open,#app .ac-done{border-color:#0a9560;background:rgba(10,149,96,.09)}
#app .ac-info{flex:1;display:grid;gap:4px}#app .ac-info b{font-size:17px}#app .ac-info small{font-size:13px;opacity:.75}
#app .ac-info progress{width:100%;height:6px;accent-color:#0a9560}
#app .ac-tag{padding:7px 14px;border-radius:999px;background:#067a4e;color:#fff;font-size:13px;font-weight:600}
#app .ac-locked .ac-tag{background:rgba(128,128,128,.25);color:inherit}
#app fieldset{margin:16px 0;padding:14px;border:1.5px solid rgba(128,128,128,.3);border-radius:14px;min-width:0}
#app legend{padding:0 6px;font-weight:600}
#app fieldset label{display:flex;gap:10px;align-items:center;margin:8px 0;padding:12px;border:1px solid rgba(128,128,128,.3);border-radius:10px;cursor:pointer;overflow-wrap:anywhere}
#app fieldset input{accent-color:#067a4e;flex:none}
#app fieldset label:has(input:checked){border-color:#0a9560;background:rgba(10,149,96,.12)}
@media print{.site-header,.site-footer,#app>h1,#app>button{display:none!important}}
</style>`);

  // Signed-in visitors see one "My account" button
  try {
    if (Object.keys(localStorage).some(k => /^sb-.+-auth-token$/.test(k))) {
      document.querySelectorAll(".auth-login").forEach(b => b.hidden = true);
      document.querySelectorAll(".auth-signup").forEach(b => b.textContent = "My account");
    }
  } catch (e) {}

  // Offer the exam on each course page and on the dashboard
  function offer() {
    const m = location.hash.match(/^#(c|html|css|js|py)$/) || location.pathname.match(/^\/(c|html|css|js|py)\/$/);
    if (location.hash === "#dashboard") app.insertAdjacentHTML("beforeend", `<a class="ac-exam" href="#account">Final exams and certificates</a>`);
    else if (m && !app.querySelector(".ac-exam")) app.insertAdjacentHTML("beforeend", `<a class="ac-exam" href="#final-${m[1]}">${NAMES[m[1]]} final exam and certificate</a>`);
  }
  const route = window.show;
  window.show = () => {
    const h = location.hash, f = h.match(/^#final-(c|html|css|js|py)$/), cert = h.match(/^#cert-([\w-]+)$/);
    const acc = h === "#account" || h === "#signup" || /^#(access_token|error)=/.test(h);
    if (!f && !cert && !acc) { route(); offer(); return; }
    if (!cfg.url || !cfg.key) return closed();
    view(`<h1>Loading...</h1>`);
    (f ? final(f[1]) : cert ? certificate(cert[1]) : account()).catch(fail);
  };
  if (/^#(final-|cert-|account|signup|dashboard|access_token|error=|(c|html|css|js|py)$)/.test(location.hash)) { show(); updatePage(); } else offer();
})();
