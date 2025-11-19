import React from "react";
import { FadeLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className={"flex justify-center items-center"}>
      <h1 className="text-xl font-bold sm:text-xl  lg:text-2xl lg:font-semibold bg-[#8a57ff] bg-clip-text text-transparent tracking-widest flex  ">
        LOADING . . . .   
      </h1>
    </div>
  );
};

export default LoadingSpinner;
