import Container from "@mui/material/Container";
import { useContext } from "react";
import { WeatherContext } from "../context/context";

export default function Detailes() {

  const weather = useContext(WeatherContext)

  

  return (
 <>
 <p className="text-white mb-5 pl-5 text-lg">Weather details</p>
   <Container
        maxWidth="md"
        className="bg-gray-800/30 shadow-lg shadow-white rounded-xl p-10 items-end justify-between grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 "
      >
        <div className="bg-gray-950/70 text-white p-5 rounded-2xl flex flex-col items-center gap-1">
            <h3 className="text-sm text-gray-300">feels like</h3>
            <h4>{weather?.current?.feelslike_c}° c</h4>
        </div>
        <div className="bg-gray-950/70 text-white p-5 rounded-2xl flex flex-col items-center gap-1">
            <h3 className="text-sm text-gray-300"> {weather?.current?.wind_dir} Wind</h3>
            <h4>{weather?.current?.wind_mph}mph</h4>
        </div>
        <div className="bg-gray-950/70 text-white p-5 rounded-2xl flex flex-col items-center gap-1">
            <h3 className="text-sm text-gray-300">Humidity</h3>
            <h4>{weather?.current?.humidity}%</h4>
        </div>
        <div className="bg-gray-950/70 text-white p-5 rounded-2xl flex flex-col items-center gap-1">
            <h3 className="text-sm text-gray-300">UV</h3>
            <h4>{weather?.forecast?.forecastday[0]?.day?.uv}</h4>
        </div>
        <div className="bg-gray-950/70 text-white p-5 rounded-2xl flex flex-col items-center gap-1">
            <h3 className="text-sm text-gray-300">Visbility</h3>
            <h4>{weather?.current?.vis_miles} mi</h4>
        </div>
        <div className="bg-gray-950/70 text-white p-5 rounded-2xl flex flex-col items-center gap-1">
            <h3 className="text-sm text-gray-300">Pressure</h3>
            <h4>{weather?.current?.pressure_mb} hpa</h4>
        </div>
   </Container>
 </>
  )
}
