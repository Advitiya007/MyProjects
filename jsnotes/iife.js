// database conncetion hai fxn likha turant hi execute kyu? specially ek file database connection application start
//global scope kuch vars ham fxn andr woh global var problem na kren fxn mein jo declare alag scope immediate executre 2 reaosn
//Immediately Invoked Function Expressions (IIFE)

/*function one()
{
    console.log("hey");
    
}
one()
*/
(function one()
{
    console.log("hey");
    
} )();//semicolon imp

//()()
//fxn call fxn execution
//global scope ke pollutions se bchne ke liye iife interview 

( function two() {
    
{ //named iife
    console.log("hey");
    
}

}) ();
(()=>
    {
        console.log("hey")
    }
)();

((name)=>
    {
        console.log(`hey ${name}`)
    }
)('advi')
//call stack and phases on yellow n.b