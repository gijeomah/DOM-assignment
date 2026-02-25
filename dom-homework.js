 // Add a heading tag to the DOM Element
const body = document.body;
const h1 = document.createElement('h1');
body.append(h1);
h1.className="highlight";
//highlight=document.getElementsByClassName('highlight');
h1.textContent = "Welcome to DOM";
// Making a Paragraph tag + list
const p = document.createElement('p');
body.append(p);
p.textContent = "This is your first DOM homework assignment";
const ul = document.createElement('ul');
body.append(ul);
const li = document.createElement('li');
ul.append(li);
const li_2 = document.createElement('li');
ul.append(li_2);
const li_3 = document.createElement('li');
ul.append(li_3);
li.textContent="I will get into University";
li_2.textContent = "I will make over 6+ figures";
li_3.textContent = "I will have a fullfilling life";
//Adding a background color to the heading 
h1.style.backgroundColor = "#b42a74";
// Creating a button element
const button = document.createElement('button');
button.textContent = "Add new list item";
const myDiv = document.getElementById('myDiv');
//Putting the button below the myDiv + Event listner
myDiv.append(button);
var x = 0
button.addEventListener('click',function(){
    var li_4 = document.createElement('li');
    ul.append(li_4);
    x+=1;
    li_4.textContent="New list item " + x;
    var r = Math.random()*256;
    var b = Math.random()*256;
    var g = Math.random()*256;
    //li_4.style.backgroundColor = "rbg("+r+','+g+','+b")"
    li_4.style.color = "rgb("+r+','+g+','+b+")";

})
myDiv.addEventListener('click',function(){
    var r = Math.random()*256;
    var b = Math.random()*256;
    var g = Math.random()*256;
    //li_4.style.backgroundColor = "rbg("+r+','+g+','+b")"
    myDiv.style.backgroundcolor = "rgb("+r+','+g+','+b+")";
})
//h1.append()

//const class name {
    //constructor(parameters) {
        
    //}
//}
