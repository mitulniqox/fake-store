import React from "react";

const Loading = ({ lazy }) => {
  return (
    <div className={`p-40 flex items-center justify-center ${
      lazy ? '' : 'min-h-[calc(100vh-11rem)] mt-24'
    }`}>
      <div className="w-24 h-24 rounded-full border-4 border-gray-300 border-t-red-500 animate-spin"></div>
    </div>
  );
};

export default Loading;
