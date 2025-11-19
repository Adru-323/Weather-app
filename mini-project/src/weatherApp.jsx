 import { useState } from 'react'
import InfoBox from './infoBox'
import SearchBox from './searchBox'


export default function weatherApp(){
    const [weatherInfo ,setWeatherInfo] = useState({
        city:"Pune",
        feelsLike :24.44,
        temp:24,
        tempMin :23,
        tempMax:26,
        humidity :25,
        weather:"haze"
    })

    let updateInfo = (Info) => { //this just set the data irrespective of variable passed
        setWeatherInfo(Info);
    }

    return(
        <div style={{textAlign : "center"}}> 
            <h1>weather app by Adarsh</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info ={weatherInfo}/>
        </div>
    )
}