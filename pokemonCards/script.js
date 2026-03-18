// let m=document.getElementById("main");
// var s= "";
// for( let i=0;i<4;i++)
// {
//     s=s+"<h1>Helloooo</h1>";
// }
// m.innerHTML=s;

let cards=document.getElementById("main");
let s="";
let arr=["https://i.pinimg.com/736x/90/58/d1/9058d1e86a11049323014ebd3fab8f53.jpg",
         "https://i.pinimg.com/736x/d7/1c/55/d71c55601478157fed16924d652bce7f.jpg",
         "https://i.pinimg.com/736x/a1/55/8e/a1558e07fc032bfc69222bfd564bbf25.jpg",
         "https://i.pinimg.com/736x/7a/13/40/7a13407cd778b9da0a443eff81077688.jpg",
         "https://i.pinimg.com/736x/9f/e7/54/9fe75413ec378d59999fd0bb2d754926.jpg"];
for(let i=1;i<=50;i++){
    let a= Math.floor(Math.random()*5);
    s+=`<div class="card"><img src=${arr[a]}></div>`;
}
cards.innerHTML=s;