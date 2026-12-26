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
    printf("%d\n", add(2, 3));
    return 0;
}`,o:"5",q:"What does return do?",a:["Sends a value back","Prints text","Repeats code"],r:0,x:"Write a function that multiplies two numbers."},
{t:"Arrays",d:"An array stores many values of one type. Counting starts at 0.",
c:`#include <stdio.h>

int main(void) {
    int n[3] = {10, 20, 30};
    printf("%d\n", n[1]);
    return 0;
}`,o:"20",q:"What is the index of the first item?",a:["1","0","-1"],r:1,x:"Add up all the items with a loop."},
{t:"Strings",d:"A string is an array of characters ending with a null character. strlen() counts the characters.",
c:`#include <stdio.h>
#include <string.h>

int main(void) {
    char name[] = "Luswa";
    printf("%zu\n", strlen(name));
    return 0;
}`,o:"5",q:"Which header declares strlen()?",a:["stdio.h","string.h","math.h"],r:1,x:"Print your name and its length."},
{t:"Pointers",d:"A pointer stores the address of a variable. Use &amp; to get an address and * to read the value there.",
c:`#include <stdio.h>

int main(void) {
    int x = 7;
    int *p = &x;
    printf("%d\n", *p);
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
    printf("%d\n", s.marks);
    return 0;
}`,o:"75",q:"Which symbol reads a struct member here?",a:[".","#","%"],r:0,x:"Add a year member and print it."},
{t:"Dynamic memory",d:"malloc() reserves memory while the program runs. Check that it worked, and call free() when done.",
c:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = malloc(sizeof *p);
    if (p == NULL) return 1;
    *p = 42;
    printf("%d\n", *p);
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
    printf("Saved\n");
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
  `<button id="finish">Check my score</button><p id="score" role="status"></p><p><a href="#">Back to lessons</a></p>`;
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
function show(){
  const i=Number(location.hash.slice(1))-1, l=lessons[i];
  scrollTo(0,0);
  if(location.hash==="#exam"){showExam();return;}
  if(location.hash==="#certificate"){
    app.innerHTML=`<h1>Certificate preview</h1><div class="cert"><p>Letter of completion</p><h2>Student name</h2><p>has completed the C programming course and passed the final exam.</p><p>Luswa Clinton. Date and verification code go here.</p></div><p>The exam and certificate open once sign-in is added.</p><a href="#">Back to lessons</a>`;
    return;
  }
  if(!l){
    const d=done(), link=(x,n)=>`<button onclick="location.hash=${n+1}">${n+1}. ${x.t}${d.includes(n)?" ✓":""}</button>`;
    app.innerHTML=`<h1>Learn C from basic to advanced</h1><p>Free lessons with real code, quick questions and exercises.</p><a class="btn" href="#1">Start lesson 1</a><p>${d.length} of ${lessons.length} quizzes passed</p>`+
    [["Basic",0,4],["Intermediate",4,7],["Advanced",7,11]].map(([name,s,e])=>`<h2>${name}</h2><div class="list">${lessons.slice(s,e).map((x,k)=>link(x,s+k)).join("")}</div>`).join("")+`<p><a class="btn" href="#exam">Take the practice exam</a></p><p><a href="#certificate">See the certificate preview</a></p>`;
    return;
  }
  app.innerHTML=`<h1>${l.t}</h1><p>${l.d}</p><pre>${esc(l.c)}</pre>
  <button id="see">Show output</button><pre class="out" id="out" hidden>${l.o}</pre>
  <h2>Quick check</h2><p>${l.q}</p>${l.a.map((a,n)=>`<button class="opt" data-n="${n}">${a}</button>`).join("")}<p id="res" role="status"></p>
  <h2>Your turn</h2><p>${l.x}</p><a href="https://www.programiz.com/c-programming/online-compiler/" target="_blank" rel="noopener">Open an online C compiler</a>
  <div class="nav"><a href="#${i||""}">Previous</a><a href="#${i+1<lessons.length?i+2:""}">${i+1<lessons.length?"Next lesson":"Back to all lessons"}</a></div>`;
  document.getElementById("see").onclick=()=>document.getElementById("out").hidden=false;
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    if(Number(b.dataset.n)===l.r){try{localStorage.setItem("done",JSON.stringify([...new Set([...done(),i])]))}catch(e){}}
    document.getElementById("res").textContent=Number(b.dataset.n)===l.r?"Correct. Well done.":"Not yet. Read the code again and try another answer.";
  });
}
addEventListener("hashchange",show);
show();
