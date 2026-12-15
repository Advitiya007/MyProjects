//promsie eventual completeion gfailuer
//aise events sarre kam abhi ni 
//net request ni sirf disck pr utni speed se nhi
//file kernal  calculative database request aur content
//reponse aysnch porogramming async wait modern promises 
//promise future mein ajke 
//The Promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
//zyadatar conusme bnate bhi hain 
const p1= new Promise(function(resolve,reject){//proise ceeeate consumption bhi abhi
   
    setTimeout(function(){
console.log("async task complete");
//resolve method connect  
resolve()//ab aagya promsie consumed
    },1000)
}) //promise abhi keyword abhi
p1.then(function(){
console.log("promise consumed");//yeh toh abhi tk ni aaya 
//resoove not connected to then yet

})//resolve related callback milta fxn auto argument milta reyirn value from above

new Promise(function(resolve,reject)
{
    setTimeout(function(){
console.log("task");
resolve()

    },1000)
}).then(function(){
    console.log("2 complrtr");
    
})

//3p

const p3=new Promise(function(resolve,reject){
    //nret se koi data aaya ho
    setTimeout(function(){
resolve({username:"cjjfe",emaol:"fnbwjfkn"})//can send any data para passed received by then
    },1000)
})
p3.then(function(user){//expect data  try oputiing user and log
console.log(user);

})

//p4++++++++++=

const p4= new Promise(function(resolve,reject){
    setTimeout(function(){
//eroor baaed check 
let error=true
if (!error)
{
    resolve({username:"passed",password:"3456"})
}
else {reject('erroorrrsomething went worng')//it rreally came like an erroor uncausght red lie and this line when i didnt use catch
    //we using rjeect here
}
    },2000)
})
//consuming this promise
//then values dedoge catch lgake agr eror woh value lenge

/*const usersh=p4.then ((user)=>{//pura obj ni sirf username lena chahte destructure bhi pr long scenario
    console.log(user);
    return user.username //woh jahan kahan var declare try

})//aise toh data ni mil raha 
console.log(usersh);
*/
//chianing
//datbase very imp
p4
.then ((user)=>{
    console.log(user);
    return user.username
})
.then((myus)=>{
console.log(myus);//passed when error ni mkia

})
.catch(function(eroor){
    console.log(eroor);//now simple line eroor something wrong

    
}).finally(()=>{

    console.log("the promise is either resolved or rejected");
//the promise is either resolved or rejected
//is like a default
    
    
})//x amount of time baad btado hogya kia
