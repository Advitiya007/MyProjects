//literally ek obj bnana
//basic unit
const user={
    username:"tanjiro",
    logn:89,

    getuser:function(){
        console.log("got detials from username");
        console.log(`blah ${this.username}`);//konse username node browser mem js engine rkha fxn detailleli user var kia hai fxn ka scope usko btaya ni bahr se kuch lena so this
        
        console.log(this);//obj mem mein ek sathrkha gya sarra obj aagya
        
    }
}
//run krwan pdega method hai sirf ref nhi de skte
console.log(user.getuser());//undefined bhi ayaa haiy?

//map how which user which pr loop...thiskyeyword curr context
console.log(this);//window mere obj sir 

//++++++++++constructor fxn ++++++++++++
//const p1=new Promise()//new Date
//new context bnane ka kaam constructore case promsie date need new context
//fxn ek var hi run ek hi gc
function uuser(username,login)
{
 //var 
 this.username=username//pass krke jo de rahe hain
this.login=90;

this.greet=function(){
    console.log(`hey ${this.username}`);
    
}


 return this //pass obj
 //cghahe return this mt dalo
}

const u1= new uuser("tan",89)
console.log(u1.constructor);//function uuser
const u2=new uuser("hey",89)//if not new overwritten
console.log(u2);
//new ..emptu obj creeate jise instance ...likenode mein {}
//2 constr fxn call new kw karan args pavk then give
//this kw args ke andr inject
//fxn andr miljate hain
