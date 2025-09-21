import {  useContext } from "react";
import { WeatherContext } from "../context/context";
export default function Status() {
  const weather = useContext(WeatherContext)
  console.log(weather);
  
  return (
    <div>
      <div
        className="bg-gray-950/30 shadow-lg shadow-white rounded-xl p-10 flex flex-col lg:flex-row gap-2 items-center text-center lg:items-end justify-between"
      >
        <div className="left  w-1/3 flex flex-col  gap-10 items-center">

          <h1 className="text-4xl sm:text-6xl font-semibold tracking-widest text-white">{weather?.location?.name }</h1>
          <div className="flex items-center justify-center gap-2"> 
            <p className="temporary text-6xl text-orange-500 font-semibold"> 
            {weather?.current?.temp_c  }°
            </p>
            <img src={weather?.current?.condition?.icon  }  alt="" />
          </div>


        </div>


        <div className="right text-left text-white text-2xl p-4 grid  gap-2 ">
            <p className="text-orange-500 font-bold text-4xl">   {weather?.current?.condition?.text  }</p>
            <p> <span className="text-gray-400">min temp : </span>  {weather?.forecast?.forecastday[0]?.day?.mintemp_c  }°</p>
            <p> <span className="text-gray-400">max temp : </span>   {weather?.forecast?.forecastday[0]?.day?.maxtemp_c }° </p>
        </div>

      </div>
    </div>
  );
}
