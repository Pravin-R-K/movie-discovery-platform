import React from "react";

const Loader = ({ message = "Loading..." }) => {
  return (
    <div className="text-center text-white py-5">
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>

      <p className="mt-3">{message}</p>
    </div>
  );
};

export default Loader;
