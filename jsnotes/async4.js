
//asynch koi response aayega matlab

async function getall(){
  try{ const responsi =await fetch('https://jsonplaceholder.typicode.com/users')//feytch andr url await waiting databse se value
   const data= await responsi.json()//converting string to obj
   console.log(data);
  }
  catch(error){
    console.log("eeroorr");
    
  }
}
getall()
//romise {<pending> uske niche arr and data
//await reponsi all data in obj sahi
//data may take time to come
//without try catch bhi kia but better too addcatch me

///then catch

fetch('https://jsonplaceholder.typicode.com/users')
 .then((yo)=>{
    return yo.json()//return toh krdia but print
 })
 .then((dttaa)=>{
console.log(dttaa);

 })
 //.catch((error)=>
   // console.log("rroror"))
 .catch(function(error){
    console.log("rroror")})
    
 

