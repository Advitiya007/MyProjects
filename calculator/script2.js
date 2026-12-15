let display=document.getElementById("display")
let btns=document.querySelectorAll("button")
let ans=" "

btns.forEach((e)=>
{
    e.addEventListener("click",a=>{
     let  dataofeach=a.target.innerHTML
if(dataofeach=="="){
    ans=eval(ans)
display.value=ans
}
else if(dataofeach=="AC"){
    ans=""
display.value=0
}
else if(dataofeach=="DEL"){
    ans=ans.slice(0,-1)
    display.value=ans

}
else{
     ans+=dataofeach
     display.value=ans


}
    })
    
})
//It's a good practice to use the value property instead of innerHTML when working with input fields, as it provides a more direct and efficient way to access the value of the element.