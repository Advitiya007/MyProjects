class User {
    constructor(username){
        this.username = username
    }

    logMe(){//aiwe hi ek method
        console.log(`Username: ${this.username}`);
    }
//jiase hi ek user bne use ek new id unique id mile
    static createId(){//static access krne se rok deta 
        //yeh fxn hai pr apke liye ni hai
        return `123`//assume kro hr baar unique
    }
}

const hitesh = new User("hitesh")
// console.log(hitesh.createId())
//eslye es vale ne eroor dedia

//ske aur class bnali 
class Teacher extends User {
    constructor(username, email){
        super(username)//order not dpoeendent
        this.email = email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")
console.log(iphone.createId());//log me kia woh hogyua 
//static krdia tab child ko bui access krne ni de raha