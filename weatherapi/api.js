
let valuesearch=document.getElementById("valuesearch")
let city=document.getElementById("city")
// let temp=document.getElementsByClassName("temp")
let temp=document.querySelector(".temp")

let desc=document.querySelector(".description")
let humidity=document.getElementById("humidity")
let pressure=document.getElementById("pressure")
let clouds=document.getElementById("clouds")
let form=document.querySelector("form")


form.addEventListener("submit",(event)=>{
    event.preventDefault();
    // sync vgyaar ki wat krwa reahe 
    if(valuesearch.value!=""){
        searchweh();
    }
})


// app id to use the weather api
let id="fc9ea1d852a9ac24deff15657786667d"
let url="https://api.openweathermap.org/data/2.5/weather?units=metric&appid="+id;

console.log(humidity.innerText);
// console.log(pressure.querySelector("figcaption").innerText);

const searchweh=()=>{
 fetch(url + '&q='+ valuesearch.value)
 .then((response)=>{
    if(!response.ok){
        console.log(response.ok)
        throw new Error("failed , status:"+response.status)
    }
    return response.json()
    
   
})
 .then (data=>{
    console.log(data);
    // 400 rn cant look up te result cause bheja hi ni
    if(data.cod==200){

        city.querySelector("figcaption").innerText=data.name
city.querySelector("img").src="https://flagsapi.com/"+data.sys.country+"/shiny/32.png"
temp.querySelector("img").src="http://openweathermap.org/img/wn/"+data.weather[0].icon+"@4x.png";
temp.querySelector("figcaption").innerText=data.main.temp+"°C";
desc.innerText=data.weather[0].description;
humidity.innerText="Humidity:hi "+data.main.humidity+"%";
pressure.innerText="Pressure: "+data.main.pressure+" hPa";
clouds.innerText="Clouds: "+data.clouds.all+"%";
console.log(data.weather[0].icon);
console.log("Humidity:hi "+data.main.humidity+"%");
    }
 })
 .catch((err)=>{
    console.error("Error fetching weather hhhhhhhhhhhhhhhhdata:", err);
    alert("City not found, please try again.");
    valuesearch.value="";
  })
}

// data is teh data returned 
// the user data didnt get received so &q 
// if enetered is q=rigth cod ==200 vrna anything else