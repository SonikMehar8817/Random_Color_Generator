import React, { useState } from "react";

const App = () => {
  const [color, setColor] = useState("#000000");
  const [typeOfColor, setTypeOfColor] = useState("hex");

  const generateRandomNumber = (val) => {
    return Math.floor(Math.random() * val);
  };
  const handleHexColor = () => {
    const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexColor = "#";
    for (let i = 0; i < 6; i++) {
      hexColor += hex[generateRandomNumber(15)];
    }
    setColor(hexColor);
    console.log(hexColor);
  };

  const handleRgbColor = () => {
    const rgbColor = `rgb(${generateRandomNumber(256)},${generateRandomNumber(
      256
    )},${generateRandomNumber(256)})`;
    console.log(rgbColor);
    setColor(rgbColor);
  };

  return (
    <div className="container">
      <div className="main">
        <div className="button-box">
          <button onClick={() => setTypeOfColor("hex")}>
            Hex Color Generate{" "}
          </button>
          <button onClick={() => setTypeOfColor("rgb")}>
            RGB Color Generate{" "}
          </button>
          <button
            onClick={typeOfColor === "hex" ? handleHexColor : handleRgbColor}>
            Random Color Generator{" "}
          </button>
        </div>
        <div style={{background:color}} className="display-color">
          {typeOfColor==='hex'?<p>HEX Color : </p>:<p>RGB Color :  </p>}
          <p>{color}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
