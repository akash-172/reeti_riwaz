import React from "react";

const loading = () => {
  return (
    <div className="bg-white h-screen flex flex-col gap-4 items-center pt-24">
      <div className="relative w-32 h-32 bg-gray-800 rounded-full flex justify-center items-center animate-pulse">
        <div className="w-16 h-16 border-4 border-t-4 border-white border-solid rounded-full animate-spin"></div>
      </div>
      <h2 className="text-muted-foreground">Loading...</h2>
    </div>
  );
};

export default loading;
