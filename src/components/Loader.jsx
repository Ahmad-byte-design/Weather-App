import { CirclesWithBar } from "react-loader-spinner";

export default function Loader() {
  return (
   <div className="fixed left-1/2 top-1/2 -translate-1/2">
     <CirclesWithBar
      color="#f97316"
      outerCircleColor="#f97316"
      innerCircleColor="white"
      barColor="#f97316"
      ariaLabel="circles-with-bar-loading"
      wrapperStyle={{}}
      wrapperClass=""
      visible={true}
    />
   </div>
  );
}
