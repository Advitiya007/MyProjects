//mathpi value 3.14 can i do it 4 y or y not
//key pi math pura kodule usme mein se 
//ab uski value leli stopre kahan decriptor const mein
const descripter = Object.getOwnPropertyDescriptor(Math, "PI")

// console.log(descripter);
//value 3.14...writabke false...enumerable false..confgurabkle falkse..
//ham bhi kr skte hain apne obj pr es trah ki props hai aur ham khud bhi k skte hain

// console.log(Math.PI);//3,14
// Math.PI = 5 ..overwrite krne ka gtry kia pr hua ni y?
// console.log(Math.PI);//3,14
//obj declare ke trakee
//const mynewoiobj= Object.create(null)
//m2
const chai = {
    name: 'ginger chai',
    price: 250,//log chai obj aagya 
    isAvailable: true,//

    orderChai: function(){//yeh fxn end pr add kia to applyy on our loop
        //pura fcn aise hi aajata
        console.log("chai nhi bni");
    }
}
//kla  chai likha toh undefined aaya
//prop ka descriiotor so object toh chai toh toh props like name vgayar

console.log(Object.getOwnPropertyDescriptor(chai, "name"));
//writable ya confugurable try
//mera code a few plavces i get to define its props
//kis ko disrupt krna leik me name
//writable stream duff
Object.defineProperty(chai, 'name', {
    //writable: false,  //esse writabkle aur ennumerable ab false hogye 
    enumerable: true,//jab ese false kia toh name wlaa ni aata tha
    
})

console.log(Object.getOwnPropertyDescriptor(chai, "name"));


//for of chla ke dekhia
//agr sirf chai kia toh yeh kaam krega?...no value of chaii not iterable cause its an obj ..iteable o not diff situation
//so use enteries to kinda make it iterable
for (let [key, value] of Object.entries(chai)) {
    if (typeof value !== 'function') {//code fat jayega so check lgana podta
        
        console.log(`${key} : ${value}`);
    }
}