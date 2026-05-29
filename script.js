const display =
document.getElementById(
"display"
);

const historyList =
document.getElementById(
"historyList"
);

const themeBtn =
document.getElementById(
"themeBtn"
);

/* CALCULATOR */

function append(value){

display.value+=value;

}

function clearDisplay(){

display.value="";

}

function deleteLast(){

display.value=
display.value.slice(
0,
-1
);

}

function calculate(){

try{

if(
display.value===""
)return;

const exp=
display.value;

const result=
eval(exp);

display.value=
result;

saveHistory(
exp,
result
);

}

catch{

display.value=
"Error";

}

}

/* HISTORY */

function saveHistory(
exp,
result
){

const li=
document.createElement(
"li"
);

li.textContent=
`${exp} = ${result}`;

li.addEventListener(
"click",
()=>{

display.value=
result;

}
);

historyList.prepend(
li
);

}

function clearHistory(){

historyList.innerHTML=
"";

}

/* KEYBOARD */

document.addEventListener(
"keydown",
(event)=>{

const key=
event.key;

if(
!isNaN(key)
){

append(key);

}

else if(
[
"+",
"-",
"*",
"/",
".",
"%"
]
.includes(
key
)
){

append(
key
);

}

else if(
key==="Enter"
){

event.preventDefault();

calculate();

}

else if(
key==="Backspace"
){

deleteLast();

}

else if(
key==="Escape"
){

clearDisplay();

}

}
);

/* THEME */

const savedTheme=
localStorage
.getItem(
"theme"
);

if(
savedTheme==="light"
){

document.body
.classList
.add(
"light"
);

themeBtn.innerHTML=
"☀️ Light";

}

themeBtn
.addEventListener(
"click",
()=>{

document.body
.classList
.toggle(
"light"
);

const light=
document.body
.classList
.contains(
"light"
);

if(
light
){

themeBtn.innerHTML=
"☀️ Light";

localStorage
.setItem(
"theme",
"light"
);

}

else{

themeBtn.innerHTML=
"🌙 Dark";

localStorage
.setItem(
"theme",
"dark"
);

}

}
);