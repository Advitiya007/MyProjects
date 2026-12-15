const checkboxlist=document.querySelectorAll(".customcheck")
const inputlist=document.querySelectorAll(".goalinput")
// list nofleist every metod apply to check vaues sum of values return 
const errorlabel=document.querySelector(".error")
const progressbar=document.querySelector(".progress-bar")

checkboxlist.forEach((checki)=>{


    checki.addEventListener("click",(e)=>{
        const allfieldsfilled=[...inputlist].every((input)=>{
            console.log(input.value)
            // input value truthy every will check every input field 
            // mty str=" " falsy return falsy tbhi khtm hojata 
return input.value
        })
console.log("checkbox clciked");
// to ckec  event listener click on the div section and 
// in the lie of styles ud see event listeners
if(allfieldsfilled){
checki.parentElement.classList.toggle("completed")
}
else{
// errorlabel.style.display="block"
// not a good oratcie to add css in js
progressbar.classList.add("showerror")
}
// addse sirf add hota toh do toggle 
// ek bar select par kuch aur phirse toggled
    })

    inputlist.addEventListener(value,()=>{
        
    })
})


