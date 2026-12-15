//++++++++interesting p5

const p5= new Promise(function(resolve,reject){
    setTimeout(function(){
        //eroor baaed check 
        let error=true
        if (!error)
        {
            resolve({username:"new p5",password:"3456"})
        }
        else {reject('error something went worng')//it rreally came like an erroor uncausght red lie and this line when i didnt use catch
            //we using rjeect here
        }
            },2000)//database connection .then  async wait any u wush
           
           
           // p5.then(function(){

            //})
});
//cath ni handle kr bs esme pr 
async function consumep5(){
const response=await p5//prom obj hai so p5() aise ni const ke ndr store

console.log(response);

}

consumep5()//when no error {username: 'new p5', password: '3456'}
//when error toh red line
//reject ka matlab hi eror code hota 
//unko lg raha hamne socha ki reposne aayega and store var we
//m2 .then catch or asynch trry catch
async function consumep5(){
    try {const response=await p5//prom obj hai so p5() aise ni const ke ndr store
    
    console.log(response);}
    catch(error){
        console.log(error);
        //gracefullhy handled the eroor
        //error something went worng prints
    }
    
    }consumep5()