


// inut tange krwayi get eleemnt when ever any button clciked
// do range.value+1/3 value

let checki=document.querySelectorAll("checkbox")
const range = document.getElementById("range");
for (let i = 0; i < checki.length; i++) {  

const markess=()=>{
if(checki[i]==marked){
    Range.value=Range.value+33.33*value
}
}
checkbox.addeventlistener("click",()=>{
    markess()
})
checki.forEach(checkbox => {
  let  divi= checkbox.closest("div")
let newvalu=0
   checkbox.addEventListener("click",(check)={
    if(check.checked){
        divi.style.background="green"
        newvalu=parseFloat(range.value) + 33.33;
        if(newvalu>100) newvalu=100;
        range.value=newvalu

    }
    else{
    divi.style.backgroundColor = "";
     newvalu = parseFloat(range.value) - 33.33;
      if (newvalu < 0) newvalu= 0;
      range.value = newvalu;
    }
   })
});
}