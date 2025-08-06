let data=document.querySelector(".data");
let input=document.querySelector(".input").addEventListener('keyup',
    async function(event)
    {
      if(event.key == "Enter")
      {
        let api_key="5426b7fad692b114adbff83ed381a27e";
        let api= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${this.value}&appid=${api_key}`);
        let api_result= await api.json();
        console.log(api_result);
       this.value="";
       clearPreviousData();

        data.classList.remove("data");
       allData(api_result);
      }
    }
)
function clearPreviousData() {
    // Clear innerHTML of the city name, temp, right, and left containers
    document.querySelector(".city_name").innerHTML = "";
    document.querySelector(".temp").innerHTML = "";
    
    // Clear the existing humidity and wind data
    const right = document.querySelector(".right");
    const left = document.querySelector(".left");
    right.innerHTML = ""; // Clear humidity section
    left.innerHTML = ""; // Clear wind section
}
function allData (api_result)
{
let city_name=document.querySelector(".city_name");
let temp=document.querySelector(".temp");
let right=document.querySelector(".right");
let left=document.querySelector(".left");



    city_name.innerHTML=`
    ${api_result.name}
    `;
    temp.innerHTML=`
    <p> Temp: ${api_result.main.temp} 'F</p>
    `;

    const humidityDiv=document.createElement("div");
    humidityDiv.classList.add('humidity');
    humidityDiv.innerHTML=`
    <p>Humidity : ${api_result.main.humidity}%</p>
    <p>Visibility: ${api_result.visibility}</p>
    <p> Temp: ${api_result.main.temp_max} 'F</p>
    `;
      right.appendChild(humidityDiv);

      const windDiv=document.createElement("div");
      windDiv.classList.add('wind');
      windDiv.innerHTML=`
      <p>Wind temp : ${api_result.wind.deg} 'F</p>
      <p>Wind Speed : ${api_result.wind.speed} 'F</p>
      <p>Wheather : ${api_result.weather.description}</p>
      `;
      left.appendChild(windDiv); 
 
}