import { PulseLoader } from "react-spinners";

export default function ErrorHandle({message}) {
  return (  
    <div className="fixed top-1/2 left-1/2 -translate-1/2 p-5 border border-red-700 border-b-black border-l-black border-b-4 border-l-4 text-red-700">
        <p className="flex flex-col sm:flex-row items-center gap-10 w-fit text-xl md:text-3xl font-bold text-center">{message}<PulseLoader /></p>
    </div>
  )
}
