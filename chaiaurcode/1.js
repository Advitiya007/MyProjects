let body=document.querySelector("body")
let start=document.querySelector("#start")
let stop=document.querySelector("#stop")
let  t=1000
let changei;

start.addEventListener("click",function(y){
  clearInterval(changei)
  changei=setInterval(function(e){
    let colr="#"+Math.floor(Math.random()*(16**6).toString(16).padStart(6,0))
    console.log(colr)
    body.style.backgroundColor=colr
    },1000)
    
})
stop.addEventListener("click",()=>{
  clearInterval(changei)
  console.log("stopped")
})
