function multipleBy5(num){

    return num*5
}

multipleBy5.power = 2

console.log(multipleBy5(5));//25
console.log(multipleBy5.power);//2
console.log(multipleBy5.prototype);//{}
//so fxn is a fxn and an obj too
//fxn ko obj eevrything ko obj ki tarah treat kr smte hain
console.log(Array.prototype);
//by defult some methods set of protoyypes and that empty brackets is one
//us methoda ka this hai
//protype sirf methiods ni but unka properties bhi deta
//.amaps functionality milti hai toh ham bhi jaise hr ko obj treat krte hain toh ham bhi kuch apne fxns mein aisi functionalities add kr skte hain?
//obj has props like slice aur koi prop hmari functionality rkhh legi
//findLast : ƒ findLast() //findlast [prop holdingng a fxn]


function createUser(username, score){
    this.username = username
    this.score = score
}

createUser.prototype.increment = function(){
    this.score++}//incr chlega pr 2 bnde ek hi fxn use ceate user usko kaise pta lgega kisko increase
    //kisne call kia use ni pta mama papa both called same time
    //kisne buklaya kisne context
    //jisne bhi awaz di
    //cant write chai ke andr jao uska ++
    //jisne bhi bulaya uske paas jao
    //this jis ...so added this.
    //injection of 1 kore method

    createUser.prototype.printMe = function(){
        console.log(`price is ${this.score}`);
    }//kis ka score chai aur tea so this jisne bula this

    const chai= new createUser("tanj",25)
    const tea=createUser('tea',45)

    //myarr.prototype.map()...no we write arr.map()
    //prto ka kaam woh js apne aap krlega toh yeh bts krlega

    chai.printMe()//cannot read props of undefined 
    //props inject hui hain
    //fxn protypelog usme yeh props aayi hain
    //chai ko btana pdega ke uske andr new fxnioality aayai hain yeh kaam krta hai new kw
    chai.increment()

   /* Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.
//nwa object bna so we know prototype toh usse link hoga hi yehi niche wali lina ka mtlb

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.

*/
