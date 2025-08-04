import React from "react";

function Alert({ type, text }) {
  const bgColor = type === "danger" ? "bg-red-500" : "bg-blue-800";

  return (
    <div className="absolute top-8 right-[50%] flex justify-center items-center z-999">
      <div
        className={`${bgColor} p-2 text-indigo-100 leading-none rounded-full flex justify-center items-center lg:inline-flex`}
        role="alert"
      >
        <p className={`uppercase p-2 font-semibold `}>
          {type === "danger" ? "Failed" : "Success"}
        </p>
        <p className="mr-2 px-2 py-2  text-left">{text}</p>
      </div>
    </div>
  );
}

export default Alert;
