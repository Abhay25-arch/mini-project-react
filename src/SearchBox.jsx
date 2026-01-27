import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';
export  default function SearchBox({updateInfo}){
        let [city,setcity]=useState("");
        let[error,setError]=useState(false);
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="670f97a6f0068c783b5764701342091c";
    let getWetherInfo=async ()=>{
        try{
        let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse=await response.json();
       console.log(jsonResponse);

let result = {
    city: jsonResponse.name,
    temp: jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelslike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,
        }
        console.log(result);
        return result;
    }
    catch(err){
        throw err;
    }
    };
    let handlechange=(event)=>{
        setcity(event.target.value);
    };
    let handleSubmit=async(event)=>{
        try{
        event.preventDefault();
        setError(false);
        console.log(city);
        setcity("");
        let newInfo= await getWetherInfo();
        updateInfo(newInfo);
        } catch(err){
            setError(true);
        }
    };
    return (
        <div className="SearchBox">
        <form onSubmit={handleSubmit}>
            
<TextField id="city" label="City Name" variant="outlined"  required value={city} onChange={handlechange}/>
<br></br>
<br></br>
<Button variant="contained" type="Submit" >Search</Button>
{error && (<p style={{color:"red"}}> no such place exist</p>)}
        </form>
        </div>
    )
};
