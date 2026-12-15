let display = document.getElementById("display");
let az = document.getElementById("az");
let AZ = document.getElementById("AZ");
let n19 = document.getElementById("19");
let sc = document.getElementById("sc");
// let leng = document.getElementById("len");
let rangeslider=document.getElementById("rangeslider")
let rangevalue=document.getElementById("rangevalue")
let copyicon=document.getElementById("copyicon")
// alt shift down in front of the line u wanna duplicate 


let btn=document.getElementById("generatepass")

console.log(rangeslider.value);

rangevalue.textContent=rangeslider.value;

rangeslider.addEventListener("input",()=>{
    rangevalue.textContent=rangeslider.value;
    

})

btn.addEventListener("click",()=>{

    // display.value=generatepassword();
     let str = "";
    while (str.length < rangeslider.value) {
        if (az.checked&&str.length < rangeslider.value) {
            let azstr = "abcdefghijklmnopqrstuvwxyz";
            let i = Math.floor(Math.random() * azstr.length); // Get a random index
            str += azstr[i]; // Append the character at index `i` to the string
        }
    
        if (AZ.checked&&str.length < rangeslider.value) {
            let AZstr = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            let b = Math.floor(Math.random() * AZstr.length);
            str += AZstr[b];
        }
    
        if (n19.checked&&str.length < rangeslider.value) {
            let numstr = "123456789";
            let c = Math.floor(Math.random() * numstr.length);
            str += numstr[c];
        }
    
        if (sc.checked&&str.length < rangeslider.value) {
            let scstr = "@#$%^&*";
            let d = Math.floor(Math.random() * scstr.length);
            str += scstr[d];
        }
    }
display.value = str;
})
copyicon.addEventListener('click',()=>{

    if(display.value.length>1||display.value!=""){
    navigator.clipboard.writeText(display.value)
    copyicon.innerHTML="check"
    copyicon.title="password copyed"

    setTimeout(()=>{
        copyicon.innerHTML=""
    copyicon.title=""
    })
}
})
// function generatepassword(){
//     let str = "";
//     while (str.length < rangeslider.value) {
//         if (az.checked&&str.length < rangeslider.value) {
//             let azstr = "abcdefghijklmnopqrstuvwxyz";
//             let i = Math.floor(Math.random() * azstr.length); // Get a random index
//             str += azstr[i]; // Append the character at index `i` to the string
//         }
    
//         if (AZ.checked&&str.length < rangeslider.value) {
//             let AZstr = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//             let b = Math.floor(Math.random() * AZstr.length);
//             str += AZstr[b];
//         }
    
//         if (n19.checked&&str.length < rangeslider.value) {
//             let numstr = "123456789";
//             let c = Math.floor(Math.random() * numstr.length);
//             str += numstr[c];
//         }
    
//         if (sc.checked&&str.length < rangeslider.value) {
//             let scstr = "@#$%^&*";
//             let d = Math.floor(Math.random() * scstr.length);
//             str += scstr[d];
//         }
//     }
//     return str;
// }

