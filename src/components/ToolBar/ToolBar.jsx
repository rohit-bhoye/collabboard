import React from "react";
import "./ToolBar.css";
const ToolBar = ({ activeTool, setActiveTool }) => {

  const handleTool = (tool) => {
    setActiveTool(tool);
  }

  return (
    <div className="toolbar-container">
      <button className="rectangle" onClick={() => { handleTool("rect") }}>
        Rectangle
      </button>
      <button className="circle" onClick={() => { handleTool("circle") }}>
        Circle
      </button>
      <button className="triangle" onClick={() => { handleTool("triangle") }}>
        Triangle
      </button>
      <button className="addText" onClick={() => { handleTool("text") }}>
        𝐓
      </button>
    </div>
  );
};

export default ToolBar;
