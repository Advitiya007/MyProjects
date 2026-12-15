class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}
//obj prototyype use krke obj.rptot.user=fxn
class Teacher extends User{
    constructor(use, ema, password){
        super(use)
        this.ema = ema
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.use}`);
    }
}
//new context
const chai = new Teacher("chai", "chai@teacher.com", "123")
//arr.prto.printme toh nhi likhenge arr.printme vaise hi this fxn now available js protovotoscene bts
chai.logMe()
const masalaChai = new User("masalaChai")
//user ko sirf ek username chahiye
//es masala chai pass access hai addcourseka? na

masalaChai.logMe()//eska hai
console.log(chai===masalaChai);//false
//===teacher //false
console.log(chai instanceof User);//uska inmstance hai usse leke aye jhain using new word 
//cahi iof teacher true
//teavher of user yes