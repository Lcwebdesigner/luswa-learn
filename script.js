const lessons=[
{t:"Your first program",d:"Every C program starts running at main(). printf() shows text on the screen, and \\n starts a new line.",
c:`#include <stdio.h>

int main(void) {
    printf("Hello, world!\\n");
    return 0;
}`,o:"Hello, world!",q:"Which function prints text?",a:["printf()","main()","return"],r:0,x:"Change the message to your own name."},
{t:"Variables",d:"A variable stores a value. int holds whole numbers. Use %d to print an int.",
c:`#include <stdio.h>

int main(void) {
    int age = 20;
    printf("I am %d years old\\n", age);
    return 0;
}`,o:"I am 20 years old",q:"Which type holds whole numbers?",a:["float","int","char"],r:1,x:"Add a variable called year and print it."},
{t:"If and else",d:"An if statement runs code only when a condition is true. Otherwise the else part runs.",
c:`#include <stdio.h>

int main(void) {
    int marks = 65;
    if (marks >= 50) {
        printf("Pass\\n");
    } else {
        printf("Try again\\n");
    }
    return 0;
}`,o:"Pass",q:"If marks is 40, what is printed?",a:["Pass","Nothing","Try again"],r:2,x:"Print \"Excellent\" when marks are 80 or more."},
{t:"Loops",d:"A for loop repeats code a set number of times.",
c:`#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 3; i++) {
        printf("%d ", i);
    }
    return 0;
}`,o:"1 2 3",q:"How many times does this loop run?",a:["2","3","4"],r:1,x:"Print the numbers 1 to 10."},
{t:"Functions",d:"A function is a named block of code you can reuse.",
c:`#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    printf("%d\\n", add(2, 3));
    return 0;
}`,o:"5",q:"What does return do?",a:["Sends a value back","Prints text","Repeats code"],r:0,x:"Write a function that multiplies two numbers."},
{t:"Arrays",d:"An array stores many values of one type. Counting starts at 0.",
c:`#include <stdio.h>

int main(void) {
    int n[3] = {10, 20, 30};
    printf("%d\\n", n[1]);
    return 0;
}`,o:"20",q:"What is the index of the first item?",a:["1","0","-1"],r:1,x:"Add up all the items with a loop."},
{t:"Strings",d:"A string is an array of characters ending with a null character. strlen() counts the characters.",
c:`#include <stdio.h>
#include <string.h>

int main(void) {
    char name[] = "Luswa";
    printf("%zu\\n", strlen(name));
    return 0;
}`,o:"5",q:"Which header declares strlen()?",a:["stdio.h","string.h","math.h"],r:1,x:"Print your name and its length."},
{t:"Pointers",d:"A pointer stores the address of a variable. Use &amp; to get an address and * to read the value there.",
c:`#include <stdio.h>

int main(void) {
    int x = 7;
    int *p = &x;
    printf("%d\\n", *p);
    return 0;
}`,o:"7",q:"What does &amp;x give?",a:["The value of x","The address of x","The size of x"],r:1,x:"Change x through the pointer, then print x."},
{t:"Structures",d:"A struct groups related values under one name.",
c:`#include <stdio.h>

struct Student {
    int age;
    int marks;
};

int main(void) {
    struct Student s = {20, 75};
    printf("%d\\n", s.marks);
    return 0;
}`,o:"75",q:"Which symbol reads a struct member here?",a:[".","#","%"],r:0,x:"Add a year member and print it."},
{t:"Dynamic memory",d:"malloc() reserves memory while the program runs. Check that it worked, and call free() when done.",
c:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(sizeof *p);
    if (p == NULL) return 1;
    *p = 42;
    printf("%d\\n", *p);
    free(p);
    return 0;
}`,o:"42",q:"What releases memory from malloc()?",a:["delete()","free()","clear()"],r:1,x:"Reserve space for 5 integers."},
{t:"Files",d:"fopen() opens a file. Always check the result and close the file.",
c:`#include <stdio.h>

int main(void) {
    FILE *f = fopen("note.txt", "w");
    if (f == NULL) return 1;
    fprintf(f, "Hello");
    fclose(f);
    printf("Saved\\n");
    return 0;
}`,o:"Saved",q:"Which mode opens a file for writing?",a:["r","w","x only"],r:1,x:"Read the text back using mode r."}
];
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
["Which fopen mode adds to the end of a file?","a","r","w"]
];
function showExam(){
  const qs=exam.map(([q,...a])=>({q,right:a[0],opts:[...a].sort(()=>Math.random()-.5)}));
  app.innerHTML=`<h1>Practice exam</h1><p>20 questions. You need 14 correct (70%) to pass. This is practice only and gives no certificate.</p>`+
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
    msg.textContent=`You scored ${score} of 20. ${score>=14?"You passed.":"Review the lessons and try again."}`;
    btn.textContent="Try again"; btn.dataset.done=1;
  };
}
// HTML course: title, explanation, code, question, [correct, wrong, wrong], exercise
const htmlLessons=[
["Your first page","HTML describes what is on a page using tags. Most tags open and close.",`<!DOCTYPE html>
<html>
<body>
  <p>Hello, web!</p>
</body>
</html>`,"What does HTML stand for?",["HyperText Markup Language","High Tech Modern Language","Home Tool Markup Language"],"Change the text to your name."],
["Headings and paragraphs","h1 is the main heading, h2 is a smaller one and p is a paragraph.",`<h1>My school</h1>
<h2>About</h2>
<p>We learn to code.</p>`,"Which tag is the main heading?",["h1","h6","p"],"Add another h2 and a paragraph."],
["Links","The a tag makes a link. The href attribute says where it goes.",`<a href="https://luswaclinton.online">Visit Luswa</a>`,"Which attribute holds the address?",["href","src","alt"],"Link to your favourite website."],
["Images","The img tag shows a picture. src is the file and alt describes it.",`<img src="photo.jpg" alt="A student coding">`,"What is alt for?",["Describing the image","Resizing the image","Linking the image"],"Add your own photo. Here only the alt text shows, because photo.jpg is missing."],
["Lists","ul makes a bulleted list, ol a numbered one, and li is each item.",`<ol>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ol>`,"Which tag makes a numbered list?",["ol","ul","li"],"Change it to a bulleted list."],
["Forms","A form collects information. A label names each input.",`<form>
  <label>Name <input type="text"></label>
  <button>Send</button>
</form>`,"Which tag names an input?",["label","title","name"],"Add an input with type email."]
];
const courses=[["C programming","#c","11 lessons and a practice exam"],["HTML","#html","6 lessons with live results"],["CSS","","Style your web pages"],["JavaScript","","Make pages interactive"],["AI","","Understand and use AI tools"]];
function showHome(){
  app.innerHTML=`<h1>Learn to code for free</h1><p>Choose a course.</p><div class="list">${courses.map(([n,u,t])=>u?`<button onclick="location.hash='${u}'">${n}<small>${t}</small></button>`:`<button disabled>${n}<small>Coming soon. ${t}.</small></button>`).join("")}</div>`;
}
function showHtml(){
  const i=Number(location.hash.split("-")[1])-1, l=htmlLessons[i];
  let d=[]; try{d=JSON.parse(localStorage.getItem("done-html"))||[]}catch(e){}
  if(!l){
    app.innerHTML=`<h1>HTML course</h1><p>${d.length} of ${htmlLessons.length} quizzes passed</p><progress value="${d.length}" max="${htmlLessons.length}" aria-label="Course progress"></progress><div class="list">${htmlLessons.map((x,n)=>`<button class="${d.includes(n)?"passed":""}" onclick="location.hash='html-${n+1}'">${n+1}. ${x[0]}${d.includes(n)?" ✓":""}</button>`).join("")}</div><a href="#">All courses</a>`;
    return;
  }
  const [t,text,code,q,a,task]=l;
  app.innerHTML=`<h1>${t}</h1><p>${text}</p><pre>${esc(code)}</pre><h2>Result</h2><iframe title="Result" sandbox></iframe>
  <h2>Quick check</h2><p>${q}</p>${[...a].sort(()=>Math.random()-.5).map(o=>`<button class="opt">${o}</button>`).join("")}<p id="res" role="status"></p>
  <h2>Your turn</h2><p>${task}</p><a href="https://www.programiz.com/html/online-compiler/" target="_blank" rel="noopener">Open an online HTML editor</a>
  <div class="nav"><a href="#html${i?"-"+i:""}">Previous</a><a href="#html${i+1<htmlLessons.length?"-"+(i+2):""}">${i+1<htmlLessons.length?"Next lesson":"Back to HTML lessons"}</a></div>`;
  // photo.jpg does not exist: show the alt text without a failed request
  app.querySelector("iframe").srcdoc=code.replace('src="photo.jpg"','src="data:,"');
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    const ok=b.textContent===a[0];
    if(ok){try{localStorage.setItem("done-html",JSON.stringify([...new Set([...d,i])]))}catch(e){} if(!d.includes(i))d.push(i);}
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
  app.innerHTML=`<h1>Learning dashboard</h1><p>Your progress is saved in this browser only.</p><div class="dashboard-grid">${card("C programming",readList("done").length,lessons.length,"#c")}${card("HTML",readList("done-html").length,htmlLessons.length,"#html")}</div>`;
}
function showNotFound(){
  app.innerHTML=`<h1>Page not found</h1><p>There is no lesson at this address.</p><p><a class="btn" href="#">See all courses</a></p>`;
}
const soon={"#css":"CSS","#js":"JavaScript","#javascript":"JavaScript","#py":"Python","#python":"Python"};
function showSoon(name){
  app.innerHTML=`<h1>${name}: coming soon</h1><p>This course is not written yet. You can start with C or HTML today.</p><p><a href="#c">C lessons</a></p><p><a href="#html">HTML lessons</a></p>`;
}
function showContact(){
  app.innerHTML=`<h1>Contact</h1><p>Found a mistake in a lesson, or something that does not work? Report it on the project's GitHub page. You need a free GitHub account.</p><p><a class="btn" href="https://github.com/Lcwebdesigner/luswa-learn/issues" target="_blank" rel="noopener">Report a problem</a></p>`;
}
function showTutorials(){
  showHome();
  const section=document.getElementById("tutorials");
  if(section)section.scrollIntoView();
}
const pages={"#contact":showContact,"#tutorials":showTutorials,"#references":showReferences,"#practice":showPractice,"#dashboard":showDashboard};
function show(){
  const hash=location.hash;
  if(pages[hash]){scrollTo(0,0);pages[hash]();return;}
  if(Object.hasOwn(soon,hash)){scrollTo(0,0);showSoon(soon[hash]);return;}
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
  document.title=h&&!app.querySelector(".hero")?`${h.textContent} | Learn with Luswa`:homeTitle;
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
  menuBtn.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  menuBtn.textContent=open?"✕":"☰";
}
function setSearch(open){
  panel.hidden=!open;
  searchBtn.setAttribute("aria-expanded",open);
  if(open){setMenu(false);input.value="";runSearch();input.focus();}
}
const plain=s=>s.replace(/&amp;/g,"&").toLowerCase();
const searchIndex=[
  ...lessons.map((l,i)=>({title:l.t,course:"C",url:`#${i+1}`,text:plain([l.t,l.d,l.c,l.q,l.x].join(" "))})),
  ...htmlLessons.map((l,i)=>({title:l[0],course:"HTML",url:`#html-${i+1}`,text:plain([l[0],l[1],l[2],l[3],l[5]].join(" "))})),
  {title:"C practice exam",course:"C",url:"#exam",text:"c practice exam test quiz"},
  {title:"Certificate preview",course:"C",url:"#certificate",text:"c certificate preview letter completion"}
];
// Every word must start a word in the lesson (symbols such as <a or % match anywhere)
function matchesQuery(text,query){
  return plain(query).split(/\s+/).filter(Boolean).every(w=>/^[a-z0-9]/.test(w)
    ?new RegExp("(^|[^a-z0-9])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(w.length===1?"($|[^a-z0-9])":"")).test(text)
    :text.includes(w));
}
function findLessons(query){
  if(!query.trim())return [];
  const inTitle=x=>matchesQuery(x.title.toLowerCase(),query)?0:1;
  return searchIndex.filter(x=>matchesQuery(`${x.course.toLowerCase()} ${x.text}`,query)).sort((a,b)=>inTitle(a)-inTitle(b));
}
const resultItems=found=>found.map(x=>`<li><a href="${x.url}">${x.title}<small>${x.course}</small></a></li>`).join("");
function runSearch(){
  const found=findLessons(input.value);
  results.innerHTML=resultItems(found);
  status.textContent=!input.value.trim()?"Type a topic or a piece of code.":found.length?`${found.length} result${found.length>1?"s":""}`:"No lessons match. Try another word.";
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
// Wait for homepage-enhancement.js so the home page renders once
addEventListener("DOMContentLoaded",()=>{show();updatePage();});
