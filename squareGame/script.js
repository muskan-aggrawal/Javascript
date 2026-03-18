let s1= document.getElementById("sq1");
s1.addEventListener("mouseenter",function(){
    let ran=Math.floor(Math.random()*100);
    s1.innerHTML=`<h1>${ran}</h1>`;
})
s1.addEventListener("mouseleave",function(){
    s1.innerHTML="<h1>1</h1>";
})
s1.addEventListener("dblclick",function(){
    s1.style.backgroundColor="red";
})

let s2= document.getElementById("sq2");
let clr="green";
s2.addEventListener("mouseenter",function(){
    if(clr=="green"){
        s2.style.backgroundColor="green";
        clr="red";
    }
    else{//clr===red
        s2.style.backgroundColor="red";
        clr="green";
    }
})
s2.addEventListener("mouseleave",function(){
    s2.style.backgroundColor="white";
})


let s3=document.getElementById("sq3");
s3.addEventListener("mouseenter",function(){
    let a=Math.floor(Math.random()*256); //will generate random no.s from 0 to 255
    let b=Math.floor(Math.random()*256);
    let c=Math.floor(Math.random()*256);
    s3.style.backgroundColor= `rgb(${a},${b},${c})`;
})
s3.addEventListener("mouseleave",function(){
    s3.style.backgroundColor="white";
})


let s4=document.getElementById("sq4");
s4.addEventListener("click",function(){
    let a=Math.floor(Math.random()*256); 
    let b=Math.floor(Math.random()*256);
    let c=Math.floor(Math.random()*256);
    s1.style.backgroundColor= `rgb(${a},255,255)`; //shades of blue
    s2.style.backgroundColor= `rgb(255,${b},255)`; //shades of red
    s3.style.backgroundColor= `rgb(255,255,${c})`; //shades of green
})
s4.addEventListener("mouseleave",function(){
    s1.style.backgroundColor="white";
    s2.style.backgroundColor="white";
    s3.style.backgroundColor="white";
})


let crsr=document.getElementById("cursor");
let main=document.getElementById("main");
main.addEventListener("mousemove",function(a){
    //console.log(a.x,a.y);  //it'll show coordinates in console of whereever you click on screen i.e. main
    crsr.style.left=a.x+"px"; //the small ball will also appear whereever you click , so setting its position from left(x-coordinate),top(y-coordinate)
    crsr.style.top=a.y+"px";
})