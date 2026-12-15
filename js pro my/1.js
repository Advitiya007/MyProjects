let cells=document.querySelectorAll(".cells")


//cells nodelist or something forecag
//cick button se jo bhi item click
//  usko aappend child krke
//show krwadenge screen pr

//boect ha html se le rahe hain tohshyaad
//hm pehle object json.stringify se ek uske andr lena hoga
//hmen udhr cart ko lia tha stribgify meinconvert krke
//pr woh hmne queerry selector se select kr hi lia hai
//uske ka andr data lene ke liye html object json.stringgy se hi krna hoga


//pr woh hmne local storage se object lene ke liye kia tha

//1html ka data lena..or data text lena?
//lcick hone or lenaa

//object no need causd not doing akert
//sringfy no need not cahngeing th site
//no need for local storage


function cellinput(event){

    const text= event.target
console.log("vhev");

    const datandrtext=text.getAttribute("data-text")
console.log("ej");
console.log(datandrtext);



}
//will take tye value of date and text and then display it
//on tye screen

cells.forEach((cell)=>
    {
cell.addEventListener("click",cellinput)
// console.log(`${datandrtext}`);
console.log("hey");


}

)



