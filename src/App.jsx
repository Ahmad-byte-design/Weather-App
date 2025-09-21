


// componenets
import Main from "./components/Main";
import weather_image from "../public/Weather - Copy.png";
import Loader from "./components/Loader";
import ErrorHandle from "./components/ErrorHandle";

// react hooks 
import { useEffect, useState } from "react";
import { WeatherContext } from "./context/context";

import { getWeather } from "./services/weatherService";


export default function App() {
  const [weather, setWeather] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        try{
          
          const weatherData = await getWeather(data.city);
          setWeather(weatherData)
        }catch(err){
        setError(err)
        }

        setError(null)

      }catch(err) {
        console.log(err.message)
        setError("unexpectd something happened")
      }finally{
        setLoading(false)
      }
    }
      fetchData();
  }, [] );
  

  return (
    <div>
      <div
        className="w-full min-h-screen  grayscale-100 fixed -z-10"
        style={{
          background: `url(${weather_image})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      ></div>
      <WeatherContext.Provider value={weather}>
        {loading ? <Loader /> : error ?<ErrorHandle  message={error}/>: <Main />}
      </WeatherContext.Provider>
    </div>
  );
}
