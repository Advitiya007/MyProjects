url= "https://api.spotify.com"

const xhr=new XMLHttpRequest();
xhr.open("GET", url, true);
xhr.onreadystatechange= function() {
    if (xhr.readyState === 4) {
        const data=this.responseText;
        console.log(data);
    }}





xhr.send()


 const pro1=new Promise(function(resolve,reject){
    console.log("hi");
    Button.addEventListener("click", function() {
    if(err){
        reject("Error has occured");
        
    }else{
    resolve({stri:"passa n oj=bject or an array usually an obj"});
    }
    
 })
})

 pro1.then(function(data){
    console.log(data);
 }).then((data)=>{
    console.log("this is the second then", data );
    console.log(data.stri);
    
    
 }).catch((err)=>{
 console.log("Error has occured",err);
 
 })


async function getSong(){
    try{
        const response =await fetch("https://api.spotify.com/v1/tracks/3n3Ppam7vgaVa1iaRUc9Lp");
        if(!response.ok) {
            throw new Error("Network response was not ok " + response.status);
        }
        const data =await response.json();
        // console.log(data);
    }

    catch(err){
        console.error("Error fetching song:", err);
    }
 }
getSong();


fetch()
.then((response)=>{

    return response.json();
    log("Response received:", this.response);
})
.then((data)=>{
    console.log("Data received:", data);
})
.catch(err){
    log("Error fetching data:", err);
}
