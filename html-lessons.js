// HTML course notes. Each lesson: title (t), sections (s: [heading, text, example]),
// quick check (q), answers (a: first one is correct), exercise (x).
// Text is HTML, so write tags as &lt;p&gt;. Examples are plain HTML.
const htmlLessons=[
{t:"Introduction to HTML",s:[
["What is HTML?","HTML stands for HyperText Markup Language. It describes the structure of a web page: what is a heading, what is a paragraph, what is a picture. The browser reads it and shows the page.",`<!DOCTYPE html>
<html>
  <head>
    <title>My page</title>
  </head>
  <body>
    <h1>My first heading</h1>
    <p>My first paragraph.</p>
  </body>
</html>`],
["The parts of a page","<b>&lt;!DOCTYPE html&gt;</b> says this is a modern HTML page. <b>&lt;html&gt;</b> holds everything. <b>&lt;head&gt;</b> holds information about the page, such as its title. <b>&lt;body&gt;</b> holds what you see.",""]],
q:"What does HTML stand for?",a:["HyperText Markup Language","High Tech Modern Language","Home Tool Markup Language"],x:"Write a page with your name as the heading and one sentence about yourself."},
{t:"Editors",s:[
["What you need","A text editor to write the code and a browser to view it. On a computer you can use VS Code or Notepad. On a phone you can use an online HTML editor.",""],
["Save and open","Save the file as <b>index.html</b>, then open it in your browser. After each change, save and reload the page.",`<p>If you can read this, your file works.</p>`]],
q:"Which file name ends correctly for a web page?",a:["index.html","index.txt","index.doc"],x:"Save the example as index.html and open it."},
{t:"Elements",s:[
["Start tag, content, end tag","An element usually has a start tag, some content and an end tag. The end tag has a slash.",`<p>This is one paragraph element.</p>`],
["Nesting","Elements can sit inside other elements. Close the inner one first.",`<p>HTML is <strong>fun</strong> to learn.</p>`],
["Empty elements","Some elements have no content and no end tag, such as &lt;br&gt; (new line) and &lt;hr&gt; (a dividing line).",`<p>Line one<br>Line two</p>
<hr>
<p>After the line.</p>`]],
q:"Which element has no end tag?",a:["br","p","strong"],x:"Make one word in a paragraph strong."},
{t:"Attributes",s:[
["Extra information","An attribute goes in the start tag, written as name=\"value\".",`<p title="You found me">Hold the mouse over this text.</p>`],
["The style attribute","style changes how one element looks. You will learn more in CSS.",`<p style="color: green;">This text is green.</p>`],
["The lang attribute","Put lang on the &lt;html&gt; tag so browsers and screen readers know the language.",`<!DOCTYPE html>
<html lang="en">
<body><p>This page is in English.</p></body>
</html>`]],
q:"Where do attributes go?",a:["In the start tag","In the end tag","Between the tags"],x:"Make a paragraph blue."},
{t:"Headings",s:[
["Six levels","&lt;h1&gt; is the most important heading and &lt;h6&gt; the least.",`<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h6>Heading 6</h6>`],
["Use them in order","Use one h1 for the page title, h2 for sections and h3 for parts of a section. Do not pick a heading only for its size.",""]],
q:"Which tag is the main heading?",a:["h1","h6","head"],x:"Make an outline of your school subjects using h1, h2 and h3."},
{t:"Paragraphs",s:[
["Writing paragraphs","&lt;p&gt; starts a paragraph. The browser adds space around it.",`<p>This is the first paragraph.</p>
<p>This is the second one.</p>`],
["Spaces are collapsed","Extra spaces and new lines in your code show as one space. Use &lt;br&gt; for a line break, or &lt;pre&gt; to keep the layout.",`<p>These     words
are   on one line.</p>
<pre>This     keeps
   its   layout.</pre>`]],
q:"Which tag keeps your spaces and line breaks?",a:["pre","p","br"],x:"Write your address on three lines."},
{t:"Text formatting",s:[
["Meaning and style","&lt;strong&gt; means important, &lt;em&gt; means stressed, &lt;mark&gt; highlights and &lt;small&gt; is for side notes.",`<p><strong>Warning:</strong> save your work.</p>
<p>You <em>must</em> practise.</p>
<p>Remember the <mark>end tag</mark>.</p>
<p><small>Terms apply.</small></p>`],
["Below and above","&lt;sub&gt; puts text lower and &lt;sup&gt; puts it higher.",`<p>H<sub>2</sub>O and x<sup>2</sup></p>`]],
q:"Which tag highlights text?",a:["mark","sup","em"],x:"Write the formula for carbon dioxide."},
{t:"Comments",s:[
["Notes in your code","A comment is not shown on the page. Use it to explain your code. Anyone can still read it in the page source, so never put secrets there.",`<!-- This is a comment -->
<p>Only this shows.</p>`]],
q:"How does a comment start?",a:["<!--","//","/*"],x:"Add a comment above a paragraph."},
{t:"Links",s:[
["The a element","The href attribute says where the link goes.",`<a href="https://luswaclinton.online">Visit Luswa</a>`],
["Open in a new tab","Add target=\"_blank\".",`<a href="https://luswaclinton.online" target="_blank" rel="noopener">Open in a new tab</a>`],
["Email links","Start the address with mailto:",`<a href="mailto:name@example.com">Send an email</a>`]],
q:"Which attribute holds the address?",a:["href","src","alt"],x:"Link to your favourite website."},
{t:"Images",s:[
["The img element","src is the image file and alt describes it. img has no end tag. Here the file is missing, so you see the alt text.",`<img src="photo.jpg" alt="A student coding">`],
["Size","Set width and height so the page does not jump while the image loads.",`<img src="photo.jpg" alt="School gate" width="200" height="120">`]],
q:"What is alt for?",a:["Describing the image","Resizing the image","Linking the image"],x:"Add your own photo. Put it in the same folder as your page."},
{t:"Lists",s:[
["Bulleted list","Use &lt;ul&gt; with an &lt;li&gt; for each item.",`<ul>
  <li>Tea</li>
  <li>Milk</li>
</ul>`],
["Numbered list","Use &lt;ol&gt; when the order matters.",`<ol>
  <li>Write the code</li>
  <li>Save it</li>
  <li>Open it</li>
</ol>`]],
q:"Which tag makes a numbered list?",a:["ol","ul","li"],x:"List the steps for making tea."},
{t:"Tables",s:[
["Rows and cells","&lt;tr&gt; is a row, &lt;th&gt; a heading cell and &lt;td&gt; a data cell. The style here only draws the borders.",`<style>
table, th, td { border: 1px solid; border-collapse: collapse; padding: 6px; }
</style>
<table>
  <tr><th>Name</th><th>Marks</th></tr>
  <tr><td>Amina</td><td>78</td></tr>
  <tr><td>Brian</td><td>65</td></tr>
</table>`]],
q:"Which tag makes a table row?",a:["tr","td","th"],x:"Make a timetable with two days."},
{t:"Forms",s:[
["Collecting information","A &lt;form&gt; holds inputs. A &lt;label&gt; names each one.",`<form>
  <label>Name <input type="text" name="name"></label>
  <button>Send</button>
</form>`],
["Input types","The type attribute changes what the input accepts.",`<label>Email <input type="email"></label><br>
<label>Password <input type="password"></label><br>
<label><input type="checkbox"> I agree</label>`],
["Sending data","A form needs a server or a form service to receive what people type. HTML alone does not save it.",""]],
q:"Which tag names an input?",a:["label","title","name"],x:"Build a sign-up form with a name and an email."},
{t:"Page layout",s:[
["Semantic elements","These names say what each part of a page is for.",`<header><h1>My site</h1></header>
<nav><a href="#">Home</a></nav>
<main>
  <section><h2>News</h2><p>School opens soon.</p></section>
</main>
<footer><small>My site footer</small></footer>`],
["div and span","&lt;div&gt; groups blocks and &lt;span&gt; groups words. Use them when no other element fits.",`<div style="border: 1px solid; padding: 8px;">
  A box with a <span style="color: red;">red</span> word.
</div>`]],
q:"Which element holds the main content?",a:["main","span","footer"],x:"Build a one-page profile using header, main and footer."}
];
