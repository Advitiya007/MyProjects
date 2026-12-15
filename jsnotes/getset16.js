class User {
    constructor(email, password){
        this.email = email;
        this.password = password//yahan pr cpnstructor bhi password ki value ko set krne ki koshis kr raha upr se hamne bhi niche customised values usse dedin toh en dno beech race and yeh khrab 
    }

    get email(){//agr getter kia toh setter bhi define krna hoga
        return this._email.toUpperCase()
    }//agr koi bnda value get krne ki koshi krega usse sab kuch upper case mein show honge
    set email(value){
        this._email = value//jahan bhi store hui hai vahan same hi higi
    }

    get password(){//kla set agr _pas kia tha toh get mein issue aajayega kyunki woh upr se value lene ki loshis kr raha
        return `${this._password}hitesh`//usee ham yreh de ham
    }

    set password(value){//set value denge ham ham ekuch denge kam toh hamne jaise edhr value denge
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")
//kini bhi rpops vars unpr get set lga skte hain hmare enpr aise hi yeh methiod bn jata
console.log(hitesh.email);

//fxn la rahe hain ham de rahe ham woh us r ste mein get et use krke overwrite krne mein mdt krte hain
//_ use to define like a private prop
//in objs when we using get set us _ka etna mehtav ni rehta
//tea.email
//sopecail methos hain jo mem ke uopr rkhi
//class ka object uske andr .emAIL()
//get set speccial methods leke dene mem ooverwrite 
//special keyword uspr prop pr kaam mem se leke aane ka get..rste mein overwrite 
//set email propr hi hai method ni usse access krdunga use ek value denga usse chahe 
//-emlai mein store ...arrauy length get ..bts loop lgata 
//