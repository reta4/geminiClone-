import React from "react";

import "./loading.css";
const Loading = () => (
  <div className="reload App">
    <h1>LOADING plaese wait.....</h1>

    <svg
      width="500px"
      height="500px"
      viewBox="33 0 700 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(50,50)">
        {/* <!-- Full circle with an arrowhead --> */}
        <circle
          cx="6"
          cy="40"
          r="78"
          fill="none"
          stroke="blue"
          strokeWidth="7"
        />
        {/* <!-- Arrowhead at the top of the circle --> */}
        <polygon points="5,40 0,50 5,40" fill="blue" />
        {/* <!-- Animation for rotation --> */}
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="1 7 9"
          to="180 180 0"
          dur="5s"
          repeatCount="indefinite"
        />
      </g>
    </svg>
  </div>
);

export default Loading;
