import React from "react";
import "./ToolBar.css";
const ToolBar = ({ activeTool, setActiveTool }) => {
  const handleRectangle = () => {
    setActiveTool("rect");
  };

  const handleAddText = () => {
    setActiveTool("text");
  };

  const handleCircle = () => {
    setActiveTool("circle");
  };
  
  return (
    <div className="toolbar-container">
      <button className="rectangle" onClick={handleRectangle}>
        Rectangle
      </button>
      <button className="circle" onClick={handleCircle}>
        Circle
      </button>
      <button className="addText" onClick={handleAddText}>
        𝐓
      </button>
    </div>
  );
};

export default ToolBar;
