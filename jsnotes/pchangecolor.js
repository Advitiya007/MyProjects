//const color=function document body select background color

//document select button add event set interval out fxn andr
//date change color change cont ke liye

//stop ke liye same woh c fxn available outside too changed within the atrt using which setintervsl insie it so stop button add event document queryselectro button now clearinterval
//generate a randome color thru random hex

const randomcolr = function () {
    const hex = '01233456789ABCDEF';
    //#FFFFFF WHITE
    let color = '#';
  
    for (let i = 0; i < 6; i++) {
      color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
  };
  console.log(randomcolr());
  
  let c; //bari bari overwrite kr rahe hain ham usse
  //let changecolor = function () {
  //document.body.style.backgroundColor = randomcolr();
  //};
  //without every tiem clicking start button
  const changebg = function () {
    c = setInterval(colr, 1000);
    function colr() {
      document.body.style.backgroundColor = randomcolr();
    }
  };
  const stopcolor = function () {
    clearInterval(c);
    c = null; //jaise mera eska kaam hogya use null krdia start stop hoo raha
  };
  document
    .querySelector('#start')
    .addEventListener('click', changebg); /*function () {
    // c = setInterval(changecolor(), 2000);
    c = setInterval(changebg(), 4000);
  }); //with this thing i used ese har bar click krna pdega color chnage knrne ke liye*/
  document.querySelector('#stop').addEventListener('click', stopcolor);
  