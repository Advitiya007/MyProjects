// let myName = "hitesh     " withoout space 6 with 11
// let mychannel = "chai     " true length pf tsr chhaiye 

// console.log(myName.trueLength); .trim().length esse kam hojega pr bydeafult with everystr kaise?
//yeh pop ni method chahte hain


let myHeros = ["thor", "spiderman"]


let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}

//heropower is an obj now and usme main koi prop aise lga skti hun like heropower.adi()
//

//by typing here obj before rather than the name of specific object i am providing this fxn to all the objects avail

Object.prototype.hitesh = function(){
    console.log(`hitesh is present in all objects`);
}

//myheros.hitesh()  hitesh is present in all objects
//array pas bhi available hogya obj pass toh hai hi

//power sirf array ko milgyi toh obj ko miljgei?

Array.prototype.heyHitesh = function(){
    console.log(`Hitesh says hello`);
}
//Heros.heyHitesh() espas hai
//eroPower.heyHitesh() espas no

//inheritance
//def props obj
//suppose info link  ki ek obj ke pas dusre --proto
const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}
const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport//refernce dedo dusre obj ke saath
}
//bahr bhi access de sjtre hain

Teacher.__proto__ = User

// modern syntax
//methods sets proto of specidied ovject o to obj proto or null returns obj o
Object.setPrototypeOf(TeachingSupport, Teacher)//1st access 2nds props

let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);//esko toh aise hi suew krne ke liye lleia
    console.log(`True length is: ${this.trim().length}`);
}//this.name pr undefined sir ne kia i didnt

anotherUsername.trueLength()

"hitesh".trueLength()
"iceTea".trueLength()
"cheeeese".trueLength()
"cheeese   ".trueLength()//7