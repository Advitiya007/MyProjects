let display=document.getElementById("display")
display.value=0
//elents leliye,buttons bhi lene hain queryselector
//calculation id se get elemnt by id for op 
//saath mein display?
//ke end pe?
//je end pr hai we will innerhtml use dd<p> str
//str mein store 

//str ke andr get elemnt by keydown se 
//no no get query skector? no i will dijust take that elemnt into a \
//nodelist aajegi hna??
//?nodelist ke baad 

// let btn=document.getElementsByName("button")//button taken from html file 
//now need to apply querysleector?
let btn=document.querySelectorAll("button")

console.log(btn)


// btn.forEach((e)=>{
//     e.addEventListener("click",(a)=>{
//         let value=a.innerHTML
// console.log(value)

//     })
// }
// )
// a is the event object.
// a.target refers to the element that triggered the event (the button in this case).
// a.target.innerHTML gets the inner HTML of that button.
let ans=""
// let data=0
btn.forEach((e)=>{
    e.addEventListener("click",()=>{
       let data=e.innerHTML
console.log(data)
if(data=="="){
    try{
        display.value=ans
        ans=eval(ans)
    }
    catch{
        ans="error"
    }

}

else if(data=="AC")
   {  display.value=0
console.log("c has been clicked will eras all");
ans=""}
else if(data=="DEL"){
    // ans=ans[-1:0]
    ans=ans.substring(0,substring.length-1)
    display.value=ans
}
else{
    ans+=data
    console.log(ans,"   ans");
    display.value=ans
    
}
// display.value=eval(ans)
// console.log(eval(ans));


    })
    // display.value=ans
//here error
}
)