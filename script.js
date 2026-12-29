// C lessons are in c-lessons.js
const done=()=>{try{return JSON.parse(localStorage.getItem("done"))||[]}catch(e){return []}};
const app=document.getElementById("app");
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
// Practice exam: [question, correct answer, wrong, wrong]
const exam=[
["Where does a C program start running?","main()","printf()","#include"],
["What ends most C statements?",";",":","."],
["Which header declares printf()?","stdio.h","string.h","stdlib.h"],
["Which format prints an int?","%d","%s","%f"],
["Which type stores a single character?","char","int","float"],
["What is 7 / 2 with two ints?","3","3.5","4"],
["What does % give?","The remainder","A percentage","The quotient"],
["Which operator tests equality?","==","=","!="],
["Which loop always runs at least once?","do while","for","while"],
["What does break do in a loop?","Leaves the loop","Skips one round","Restarts it"],
["What is a void function's return value?","It returns no value","Zero","One"],
["In int a[5], what is the last index?","4","5","6"],
["What ends a C string?","A null character","A full stop","A newline"],
["Which function compares two strings?","strcmp()","strlen()","strcpy()"],
["What does a pointer store?","An address","A file name","A loop count"],
["Which operator reads the value a pointer points to?","*","&amp;","%"],
["With a pointer to a struct, how do you reach a member?","-&gt;","::","#"],
["What does malloc() return if it fails?","NULL","-1","An empty string"],
["What must you call after using malloc() memory?","free()","fclose()","exit()"],
["Which fopen mode adds to the end of a file?","a","r","w"],
["Which symbol starts a single-line comment?","//","#","--"],
["Which function reads formatted input?","scanf()","printf()","puts()"],
["Which format prints a float?","%f","%d","%c"],
["Which format prints a character?","%c","%s","%d"],
["Which format prints a string?","%s","%c","%f"],
["What does int main() usually return on success?","0","1","-1"],
["Which keyword makes a variable read-only?","const","static","fixed"],
["Which is a valid variable name?","total_1","1total","total-1"],
["What does ++ do?","Adds 1","Subtracts 1","Doubles the value"],
["Which operator means logical AND?","&amp;&amp;","&amp;","and then"],
["Which operator means logical NOT?","!","~=","not="],
["What is the value of 10 % 3?","1","3","0"],
["Which statement chooses between many constant cases?","switch","for","goto"],
["What does continue do in a loop?","Skips to the next round","Leaves the loop","Ends the program"],
["Which part of a switch runs when no case matches?","default","else","other"],
["How many times does for(i=0;i&lt;4;i++) run?","4","3","5"],
["Which header declares strlen()?","string.h","stdio.h","math.h"],
["What does strlen(\"code\") return?","4","5","3"],
["Which function copies a string?","strcpy()","strcmp()","strcat()"],
["Which function joins one string onto another?","strcat()","strchr()","strlen()"],
["What is a function prototype?","A declaration before use","A test run","A kind of loop"],
["How are int arguments passed to functions?","By value","By name","By file"],
["What is a local variable's scope?","The block where it is declared","The whole program","Every file"],
["Which keyword defines a structure?","struct","class","record"],
["How do you reach a member of a struct variable?","With a dot (.)","With a colon (:)","With a slash (/)"],
["Which operator gives the size of a type?","sizeof","length","size.of"],
["Which header declares malloc()?","stdlib.h","stdio.h","memory.h"],
["Which function opens a file?","fopen()","open.file()","fread()"],
["Which function closes a file?","fclose()","free()","close.file()"],
["What does fopen() return if it fails?","NULL","0.5","The file name"]
];
function showExam(){
  const qs=exam.map(([q,...a])=>({q,right:a[0],opts:[...a].sort(()=>Math.random()-.5)}));
  app.innerHTML=`<h1>Practice exam</h1><p>${qs.length} questions. You need ${Math.ceil(qs.length*.7)} correct (70%) to pass. This is practice only and gives no certificate.</p>`+
  qs.map((x,n)=>`<fieldset><legend>${n+1}. ${x.q}</legend>${x.opts.map(o=>`<label><input type="radio" name="q${n}" value="${x.opts.indexOf(o)}"> ${o}</label>`).join("")}<p id="f${n}"></p></fieldset>`).join("")+
  `<button id="finish">Check my score</button><p id="score" role="status"></p><p><a href="#c">Back to lessons</a></p>`;
  const btn=document.getElementById("finish"), msg=document.getElementById("score");
  btn.onclick=()=>{
    if(btn.dataset.done){showExam();scrollTo(0,0);return;}
    const picks=qs.map((x,n)=>app.querySelector(`input[name=q${n}]:checked`));
    const left=picks.filter(p=>!p).length;
    if(left){msg.textContent=`Answer the remaining ${left} to see your score.`;return;}
    let score=0;
    qs.forEach((x,n)=>{
      const ok=x.opts[picks[n].value]===x.right; if(ok)score++;
      document.getElementById("f"+n).innerHTML=ok?"Correct":"Wrong. Answer: "+x.right;
    });
    app.querySelectorAll("input").forEach(i=>i.disabled=true);
    msg.textContent=`You scored ${score} of ${qs.length}. ${score>=Math.ceil(qs.length*.7)?"You passed.":"Review the lessons and try again."}`;
    btn.textContent="Try again"; btn.dataset.done=1;
  };
}
// HTML lessons are in html-lessons.js
// Move progress saved under the old 6-lesson numbering to the new lesson numbers
try{
  const old=JSON.parse(localStorage.getItem("done-html"));
  if(Array.isArray(old)&&!localStorage.getItem("done-html2")){
    const map=[0,4,8,9,10,12];
    localStorage.setItem("done-html2",JSON.stringify(old.map(n=>map[n]).filter(n=>n!==undefined)));
  }
}catch(e){}
const courses=[["C programming","#c","11 lessons and a practice exam"],["HTML","#html",`${htmlLessons.length} lessons with live results`],["CSS","https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics","Free lessons on MDN ↗"],["JavaScript","https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting","Free lessons on MDN ↗"],["Python","https://docs.python.org/3/tutorial/","Official Python tutorial ↗"],["AI","https://www.elementsofai.com/","Free Elements of AI course ↗"]];
function showHome(){
  app.innerHTML=`<h1>Learn to code for free</h1><p>Choose a course.</p><div class="list">${courses.map(([n,u,t])=>u?`<button onclick="${u[0]==="#"?`location.hash='${u}'`:`window.open('${u}','_blank','noopener')`}">${n}<small>${t}</small></button>`:`<button disabled>${n}<small>Coming soon. ${t}.</small></button>`).join("")}</div>`;
}
function showHtml(){
  const i=Number(location.hash.split("-")[1])-1, l=htmlLessons[i];
  let d=[]; try{d=JSON.parse(localStorage.getItem("done-html2"))||[]}catch(e){}
  if(!l){
    app.innerHTML=`<h1>HTML course</h1><p>${d.length} of ${htmlLessons.length} quizzes passed</p><progress value="${d.length}" max="${htmlLessons.length}" aria-label="Course progress"></progress><div class="list">${htmlLessons.map((x,n)=>`<button class="${d.includes(n)?"passed":""}" onclick="location.hash='html-${n+1}'">${n+1}. ${x.t}${d.includes(n)?" ✓":""}</button>`).join("")}</div><a href="#">All courses</a>`;
    return;
  }
  const {t,s,q,a,x:task}=l;
  app.innerHTML=`<h1>${t}</h1>${s.map(([h,text,code])=>`<h2>${h}</h2><p>${text}</p>${code?`<pre>${esc(code)}</pre><p><strong>Result</strong></p><iframe title="Result of: ${h}" sandbox></iframe>`:""}`).join("")}
  <h2>Quick check</h2><p>${q}</p>${[...a].sort(()=>Math.random()-.5).map(o=>`<button class="opt">${esc(o)}</button>`).join("")}<p id="res" role="status"></p>
  <h2>Your turn</h2><p>${task}</p><a href="https://www.programiz.com/html/online-compiler/" target="_blank" rel="noopener">Open an online HTML editor</a>
  <div class="nav"><a href="#html${i?"-"+i:""}">Previous</a><a href="#html${i+1<htmlLessons.length?"-"+(i+2):""}">${i+1<htmlLessons.length?"Next lesson":"Back to HTML lessons"}</a></div>`;
  const codes=s.map(x=>x[2]).filter(Boolean);
  app.querySelectorAll("iframe").forEach((f,n)=>f.srcdoc=codes[n]);
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    const ok=b.textContent===a[0];
    if(ok){try{localStorage.setItem("done-html2",JSON.stringify([...new Set([...d,i])]))}catch(e){} if(!d.includes(i))d.push(i);}
    document.getElementById("res").textContent=ok?"Correct. Well done.":"Not yet. Try another answer.";
  });
}
const readList=k=>{try{const v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:[]}catch(e){return []}};
function showReferences(){
  app.innerHTML=`<h1>References</h1><p>Reference pages are not written yet. For now, search the lessons or open a course.</p><p><a href="#c">C lessons</a></p><p><a href="#html">HTML lessons</a></p>`;
}
function showPractice(){
  app.innerHTML=`<h1>Practice</h1><p>Each lesson ends with a quick check and an exercise.</p><div class="list"><button onclick="location.hash='exam'">C practice exam<small>20 questions</small></button><button onclick="location.hash='c'">C lessons<small>${lessons.length} lessons</small></button><button onclick="location.hash='html'">HTML lessons<small>${htmlLessons.length} lessons</small></button></div>`;
}
function showDashboard(){
  const card=(name,n,total,url)=>`<div class="dashboard-card"><h2>${name}</h2><p>${n} of ${total} quizzes passed</p><progress value="${n}" max="${total}" aria-label="${name} progress"></progress><p><a href="${url}">Open ${name}</a></p></div>`;
  app.innerHTML=`<h1>Learning dashboard</h1><p>Your progress is saved in this browser only.</p><div class="dashboard-grid">${card("C programming",readList("done").length,lessons.length,"#c")}${card("HTML",readList("done-html2").length,htmlLessons.length,"#html")}</div>`;
}
function showNotFound(){
  app.innerHTML=`<h1>Page not found</h1><p>There is no lesson at this address.</p><p><a class="btn" href="#">See all courses</a></p>`;
}
const pages={"#tutorials":()=>showHome(),"#references":showReferences,"#practice":showPractice,"#dashboard":showDashboard};
function show(){
  const hash=location.hash;
  if(pages[hash]){scrollTo(0,0);pages[hash]();return;}
  if(hash&&!/^#(c|exam|certificate|[1-9]\d*|html(-[1-9]\d*)?)$/.test(hash)){showNotFound();return;}
  const n=Number(hash.replace(/^#(html-)?/,""));
  if(n>(hash.startsWith("#html")?htmlLessons:lessons).length){showNotFound();return;}
  if(!hash||hash.startsWith("#html")){scrollTo(0,0);hash?showHtml():showHome();return;}
  const i=Number(location.hash.slice(1))-1, l=lessons[i];
  scrollTo(0,0);
  if(location.hash==="#exam"){showExam();return;}
  if(location.hash==="#certificate"){
    app.innerHTML=`<h1>Certificate preview</h1><div class="cert"><p>Letter of completion</p><h2>Student name</h2><p>has completed the C programming course and passed the final exam.</p><p>Luswa Clinton. Date and verification code go here.</p></div><p>The exam and certificate open once sign-in is added.</p><a href="#c">Back to lessons</a>`;
    return;
  }
  if(!l){
    const d=done(), link=(x,n)=>`<button class="${d.includes(n)?"passed":""}" onclick="location.hash=${n+1}">${n+1}. ${x.t}${d.includes(n)?" ✓":""}</button>`;
    app.innerHTML=`<p><a href="#">All courses</a></p><h1>Learn C from basic to advanced</h1><p>Free lessons with real code, quick questions and exercises.</p><a class="btn" href="#1">Start lesson 1</a><p>${d.length} of ${lessons.length} quizzes passed</p><progress value="${d.length}" max="${lessons.length}" aria-label="Course progress"></progress>`+
    [["Basic",0,4],["Intermediate",4,7],["Advanced",7,11]].map(([name,s,e])=>`<h2>${name}</h2><div class="list">${lessons.slice(s,e).map((x,k)=>link(x,s+k)).join("")}</div>`).join("")+`<p><a class="btn" href="#exam">Take the practice exam</a></p><p><a href="#certificate">See the certificate preview</a></p>`;
    return;
  }
  app.innerHTML=`<h1>${l.t}</h1><p>${l.d}</p><pre>${esc(l.c)}</pre>
  <button id="see">Show output</button><pre class="out" id="out" hidden>${l.o}</pre>
  ${l.m.map(([h,text,code,out])=>`<h2>${h}</h2><p>${text}</p>${code?`<pre>${esc(code)}</pre><p><strong>Output</strong>${code.includes("scanf")||code.includes("stdin")?" (example, after typing a value)":""}</p><pre class="out">${esc(out)}</pre>`:""}`).join("")}
  <h2>Quick check</h2><p>${l.q}</p>${l.a.map((a,n)=>`<button class="opt" data-n="${n}">${a}</button>`).join("")}<p id="res" role="status"></p>
  <h2>Your turn</h2><p>${l.x}</p><a href="https://www.programiz.com/c-programming/online-compiler/" target="_blank" rel="noopener">Open an online C compiler</a>
  <div class="nav"><a href="#${i||"c"}">Previous</a><a href="#${i+1<lessons.length?i+2:"c"}">${i+1<lessons.length?"Next lesson":"Back to all lessons"}</a></div>`;
  document.getElementById("see").onclick=()=>document.getElementById("out").hidden=false;
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    if(Number(b.dataset.n)===l.r){try{localStorage.setItem("done",JSON.stringify([...new Set([...done(),i])]))}catch(e){}}
    document.getElementById("res").textContent=Number(b.dataset.n)===l.r?"Correct. Well done.":"Not yet. Read the code again and try another answer.";
  });
}
const homeTitle=document.title;
function updatePage(){
  const h=app.querySelector("h1");
  document.title=location.hash&&h?`${h.textContent} | Learn with Luswa`:homeTitle;
  app.querySelectorAll("pre").forEach(p=>p.tabIndex=0);
  document.querySelectorAll(".desktop-nav a,.mobile-menu a").forEach(a=>a.getAttribute("href")===location.hash?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
}

// Header: mobile menu and lesson search
const menuBtn=document.querySelector(".menu-toggle"), menu=document.getElementById("mobileMenu");
const searchBtn=document.querySelector(".search-toggle"), panel=document.getElementById("searchPanel");
const input=document.getElementById("searchInput"), results=document.getElementById("searchResults"), status=document.getElementById("searchStatus");
function setMenu(open){
  menu.hidden=!open;
  menuBtn.setAttribute("aria-expanded",open);
  menuBtn.textContent=open?"✕":"☰";
  menuBtn.setAttribute("aria-label",open?"Close navigation":"Open navigation");
}
function setSearch(open){
  panel.hidden=!open;
  searchBtn.setAttribute("aria-expanded",open);
  if(open){setMenu(false);input.value="";runSearch();input.focus();}
}
const plain=s=>s.replace(/&amp;/g,"&").toLowerCase();
const searchIndex=[
  ...lessons.map((l,i)=>({title:l.t,course:"C",url:`#${i+1}`,text:plain([l.t,l.d,l.c,l.q,l.x,...l.m.flat()].join(" "))})),
  ...htmlLessons.map((l,i)=>({title:l.t,course:"HTML",url:`#html-${i+1}`,text:plain([l.t,...l.s.flat(),l.q,l.x].join(" ").replace(/&lt;/g,"<").replace(/&gt;/g,">"))})),
  {title:"C practice exam",course:"C",url:"#exam",text:"c practice exam test quiz"},
  {title:"Certificate preview",course:"C",url:"#certificate",text:"c certificate preview letter completion"}
];
function runSearch(){
  const words=plain(input.value).split(/\s+/).filter(Boolean);
  const score=x=>words.every(w=>x.title.toLowerCase().includes(w))?0:1;
  const found=words.length?searchIndex.filter(x=>words.every(w=>`${x.course.toLowerCase()} ${x.text}`.includes(w))).sort((a,b)=>score(a)-score(b)):[];
  results.innerHTML=found.map(x=>`<li><a href="${x.url}">${x.title}<small>${x.course}</small></a></li>`).join("");
  status.textContent=!words.length?"Type a topic or a piece of code.":found.length?`${found.length} result${found.length>1?"s":""}`:"No lessons match. Try another word.";
}
menuBtn.addEventListener("click",()=>{setSearch(false);setMenu(menu.hidden);});
searchBtn.addEventListener("click",()=>setSearch(panel.hidden));
input.addEventListener("input",runSearch);
input.addEventListener("keydown",e=>{if(e.key==="Enter"){const a=results.querySelector("a");if(a)a.click();}});
// Close on link click, Escape, outside click or a wider screen
[menu,panel].forEach(el=>el.addEventListener("click",e=>{if(e.target.closest("a")){setMenu(false);setSearch(false);}}));
addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  if(!panel.hidden){setSearch(false);searchBtn.focus();}
  if(!menu.hidden){setMenu(false);menuBtn.focus();}
});
document.addEventListener("click",e=>{if(!e.target.closest(".site-header,.mobile-menu,.search-panel")){setMenu(false);setSearch(false);}});
matchMedia("(min-width:651px)").addEventListener("change",e=>{if(e.matches)setMenu(false);});
document.querySelector(".skip-link").addEventListener("click",e=>{e.preventDefault();app.focus();});
document.getElementById("year").textContent=new Date().getFullYear();

addEventListener("hashchange",()=>{
  setMenu(false);setSearch(false);show();updatePage();
  const h=app.querySelector("h1");
  if(h){h.tabIndex=-1;h.focus({preventScroll:true});}
});
show();updatePage();
