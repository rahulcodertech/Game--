const main=document.querySelector("main");
const overlay=document.querySelector("#overlay")

const btn=document.querySelector("button");
const timer=document.querySelector("#timer");

const box=document.createElement("div");
const scoree=document.querySelector('#scoree')

const reset=document.querySelector("#res")
box.classList.add("box");

let time=0;
let interval;
let timeout;
let score=0;
const randomcolor=()=>{
    let r=Math.floor(Math.random()*256);
    let g=Math.floor(Math.random()*256);
    let b=Math.floor(Math.random()*256);
    console.log(r,g,b);
    
    return `rgb(${r},${g},${b})`;
}

const randombox=()=>{
    box.style.backgroundColor=randomcolor();
    main.append(box);

    let mainh=main.clientHeight-box.offsetHeight;
    let mainw=main.clientWidth-box.offsetWidth;
   
    const ry=Math.random()*mainh;
    const rx=Math.random()*mainw;
    console.log(rx,ry)
    box.style.top=`${ry}px`;
      box.style.left=`${rx}px`;
};
btn.addEventListener('click',()=>{
 


clearInterval(interval);
clearTimeout(timeout)


    time = 0;                // Reset timer
    timer.textContent = time;


     interval= setInterval(()=>{

        randombox()
         time+=1;
        timer.textContent=time


},1000);
timeout=setTimeout(()=>{


clearInterval(interval);
overlay.style.display="flex"



},10000);


});

box.addEventListener('click',()=>{

    
    score+=1;
    scoree.textContent=score
    randombox();
})
reset.addEventListener('click',()=>{
    if(overlay.style.display=="flex")
    {
        overlay.style.display="none";
    }
    time = 0;                
    timer.textContent = time;
       score=0;
    scoree.textContent=score;
})