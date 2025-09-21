import { Container } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";
import { useContext } from "react";
import { WeatherContext } from "../context/context";

export default function LineCharts() {
  const weather = useContext(WeatherContext);

  // here is to get all three letter of days from forecast
  const dataChart =
    weather?.forecast?.forecastday.map((date) => {
      const datee = new Date(date?.date || "");
      const min_temp = Math.round(date?.day?.mintemp_c  ?? 'null')
      const max_temp = Math.round(date?.day?.maxtemp_c ?? null)
      const day = isNaN(datee)?"": datee.toLocaleDateString("en-US", { weekday: "short" });
      return { day, min_temp , max_temp };
    }) || [];


    
  return (
    <>
      <p className="text-white mb-5 pl-5 text-lg ">7-day weather forecast</p>
      <Container
        maxWidth="md"
        className="bg-gray-800/30 shadow-lg shadow-white rounded-xl  md:p-6 "
      >
        <LineChart
          
          series={[
            {
              curve: "natural",
              data: dataChart.map( maxTemp => maxTemp.max_temp),
              color: "red",
              label: "max temp",
            },
            {
              curve: "natural",
              data: dataChart.map( minTemp => minTemp.min_temp),
              color: "blue",
              label: "min temp",
            },
          ]}
          xAxis={[
            {
              data: dataChart.map( day => day.day),
              scaleType: "band",
            },
          ]}
          height={200}


        />
      </Container>
    </>
  );
}
