import Status from "./Status";
import Detailes from "./Detailes";
import LineCharts from "./LineCharts";


export default function Main() {
  return (
    <div className="flex items-center justify-center w-full min-h-screen">
      <div 
        className="w-full lg:w-4/5 grid grid-cols-1  xl:grid-cols-2  rounded-4xl p-10 gap-5 z-10"
      >
        <div className=" xl:col-span-2">
          <Status />
        </div>{" "}
        <div >

          <Detailes />
        </div>
        <div>
          <LineCharts/>
        </div>
      </div>
    </div>
  );
}
