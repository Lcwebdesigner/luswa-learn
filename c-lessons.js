// C course notes. m holds extra sections: [heading, text, code, output]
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
[
[["The parts of the program", "<b>#include &lt;stdio.h&gt;<\/b> brings in input and output functions. <b>int main(void)<\/b> is where the program starts. The braces { } hold its code. <b>return 0;<\/b> says it finished well. Statements end with a semicolon.", "", ""], ["Comments", "The compiler ignores comments. Use // for one line and /* */ for several.", "#include <stdio.h>\n\nint main(void) {\n    // Say hello\n    printf(\"Hi\\n\");\n    /* Say bye */\n    printf(\"Bye\\n\");\n    return 0;\n}", "Hi\nBye"]],
[["Common types", "<b>int<\/b> holds whole numbers, <b>float<\/b> and <b>double<\/b> hold decimals, and <b>char<\/b> holds one character. Print them with %d, %f and %c.", "#include <stdio.h>\n\nint main(void) {\n    float price = 9.5f;\n    char grade = 'A';\n    printf(\"%.2f %c\\n\", price, grade);\n    return 0;\n}", "9.50 A"], ["Arithmetic", "Use + - * / and %. Dividing two int values drops the decimal part. % gives the remainder.", "#include <stdio.h>\n\nint main(void) {\n    printf(\"%d %d\\n\", 7 / 2, 7 % 2);\n    return 0;\n}", "3 1"], ["Reading input", "scanf() reads what the user types. Put &amp; before an int variable. It returns how many values it read, so check it.", "#include <stdio.h>\n\nint main(void) {\n    int age;\n    printf(\"Age: \");\n    if (scanf(\"%d\", &age) == 1) {\n        printf(\"You are %d\\n\", age);\n    }\n    return 0;\n}", "Age: 20\nYou are 20"]],
[["Comparing values", "== equal, != not equal, &gt; greater, &lt; less, &gt;= and &lt;=. A single = stores a value; it does not compare.", "", ""], ["else if and logic", "Test several cases in order. &amp;&amp; means and, || means or, ! means not.", "#include <stdio.h>\n\nint main(void) {\n    int marks = 65;\n    if (marks >= 80) {\n        printf(\"Excellent\\n\");\n    } else if (marks >= 50 && marks < 80) {\n        printf(\"Pass\\n\");\n    } else {\n        printf(\"Fail\\n\");\n    }\n    return 0;\n}", "Pass"], ["switch", "switch picks a case by value. break stops it running into the next case.", "#include <stdio.h>\n\nint main(void) {\n    int day = 2;\n    switch (day) {\n        case 1: printf(\"Monday\\n\"); break;\n        case 2: printf(\"Tuesday\\n\"); break;\n        default: printf(\"Another day\\n\");\n    }\n    return 0;\n}", "Tuesday"]],
[["while", "Repeats as long as the condition is true. Change the value inside the loop, or it never ends.", "#include <stdio.h>\n\nint main(void) {\n    int n = 3;\n    while (n > 0) {\n        printf(\"%d \", n);\n        n--;\n    }\n    return 0;\n}", "3 2 1"], ["do while", "Runs the body first, then checks, so it runs at least once.", "#include <stdio.h>\n\nint main(void) {\n    int n = 0;\n    do {\n        printf(\"%d\\n\", n);\n    } while (n > 0);\n    return 0;\n}", "0"], ["break and continue", "continue skips to the next round. break leaves the loop.", "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 6; i++) {\n        if (i == 2) continue;\n        if (i == 5) break;\n        printf(\"%d \", i);\n    }\n    return 0;\n}", "1 3 4"]],
[["Parts of a function", "It has a return type, a name, parameters and a body. Use <b>void<\/b> when it returns nothing.", "#include <stdio.h>\n\nvoid greet(const char *name) {\n    printf(\"Hi %s\\n\", name);\n}\n\nint main(void) {\n    greet(\"Amina\");\n    return 0;\n}", "Hi Amina"], ["Prototypes and copies", "A prototype declares a function before main(), so you can write it lower down. C passes a copy of each value, so the original does not change.", "#include <stdio.h>\n\nvoid addOne(int n);\n\nint main(void) {\n    int x = 5;\n    addOne(x);\n    printf(\"%d\\n\", x);\n    return 0;\n}\n\nvoid addOne(int n) {\n    n++;\n}", "5"]],
[["Looping over an array", "sizeof gives the size in bytes. Dividing by the size of one item gives the number of items.", "#include <stdio.h>\n\nint main(void) {\n    int n[] = {10, 20, 30};\n    int len = sizeof n / sizeof n[0];\n    int sum = 0;\n    for (int i = 0; i < len; i++) sum += n[i];\n    printf(\"%d\\n\", sum);\n    return 0;\n}", "60"], ["Stay inside the array", "C does not check indexes. With 3 items, only 0, 1 and 2 are safe.", "", ""]],
[["Joining and comparing", "Make the array large enough for the text and the ending null character. strcmp() returns 0 when two strings are equal.", "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[20] = \"Hi \";\n    strcat(s, \"Luswa\");\n    printf(\"%s\\n\", s);\n    if (strcmp(s, \"Hi Luswa\") == 0) printf(\"Same\\n\");\n    return 0;\n}", "Hi Luswa\nSame"], ["Reading a line", "fgets() reads a whole line and will not write past the size you give. It keeps the newline.", "#include <stdio.h>\n\nint main(void) {\n    char name[30];\n    if (fgets(name, sizeof name, stdin)) {\n        printf(\"Hello %s\", name);\n    }\n    return 0;\n}", "Hello Amina"]],
[["Changing a value in a function", "Pass the address, and the function can change the original.", "#include <stdio.h>\n\nvoid addOne(int *p) {\n    (*p)++;\n}\n\nint main(void) {\n    int x = 5;\n    addOne(&x);\n    printf(\"%d\\n\", x);\n    return 0;\n}", "6"], ["Pointers and arrays", "An array name acts as the address of its first item. Set a pointer to NULL when it points to nothing.", "#include <stdio.h>\n\nint main(void) {\n    int n[] = {10, 20, 30};\n    int *p = n;\n    printf(\"%d %d\\n\", *p, *(p + 1));\n    return 0;\n}", "10 20"]],
[["typedef", "typedef gives the struct a shorter name.", "#include <stdio.h>\n\ntypedef struct {\n    char title[30];\n    int pages;\n} Book;\n\nint main(void) {\n    Book b = {\"C Basics\", 120};\n    printf(\"%s, %d pages\\n\", b.title, b.pages);\n    return 0;\n}", "C Basics, 120 pages"], ["Pointer to a struct", "Use -&gt; to reach a member through a pointer.", "#include <stdio.h>\n\nstruct Point {\n    int x;\n};\n\nint main(void) {\n    struct Point pt = {3};\n    struct Point *p = &pt;\n    p->x = 8;\n    printf(\"%d\\n\", pt.x);\n    return 0;\n}", "8"]],
[["An array at run time", "Multiply the number of items by the size of one.", "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *n = malloc(3 * sizeof *n);\n    if (n == NULL) return 1;\n    for (int i = 0; i < 3; i++) n[i] = i * 10;\n    printf(\"%d\\n\", n[2]);\n    free(n);\n    return 0;\n}", "20"], ["Common mistakes", "Forgetting free() leaks memory. Never use memory after freeing it, and never free it twice. calloc() also sets memory to zero, and realloc() resizes it.", "", ""]],
[["File modes", "<b>r<\/b> reads an existing file, <b>w<\/b> creates or replaces, and <b>a<\/b> adds to the end.", "", ""], ["Reading a file", "fgets() returns NULL at the end of the file.", "#include <stdio.h>\n\nint main(void) {\n    FILE *f = fopen(\"list.txt\", \"w\");\n    if (f == NULL) return 1;\n    fprintf(f, \"Tea\\nMilk\\n\");\n    fclose(f);\n\n    f = fopen(\"list.txt\", \"r\");\n    if (f == NULL) return 1;\n    char line[50];\n    while (fgets(line, sizeof line, f)) printf(\"%s\", line);\n    fclose(f);\n    return 0;\n}", "Tea\nMilk"]]
].forEach((m,i)=>lessons[i].m=m);
