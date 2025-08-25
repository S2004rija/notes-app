// src/components/FormattingToolbar.js
import React from "react";
import "./FormattingToolbar.css";

function FormattingToolbar({ targetId }) {
  const applyCommand = (command, value = null) => {
    const target = document.getElementById(targetId);
    if (target) {
      target.focus(); // Ensure the target regains focus
      setTimeout(() => {
        document.execCommand(command, false, value);
      }, 0); // slight delay to allow DOM to refocus
    }
  };

  return (
    <div className="formatting-toolbar">
      <button onClick={() => applyCommand("undo")} title="Undo">↩️</button>
      <button onClick={() => applyCommand("redo")} title="Redo">↪️</button>

      <button onClick={() => applyCommand("bold")} title="Bold"><b>B</b></button>
      <button onClick={() => applyCommand("italic")} title="Italic"><i>I</i></button>
      <button onClick={() => applyCommand("underline")} title="Underline"><u>U</u></button>
      <button onClick={() => applyCommand("strikeThrough")} title="Strikethrough">S̶</button>
      <button onClick={() => applyCommand("subscript")} title="Subscript">x<sub>2</sub></button>
      <button onClick={() => applyCommand("superscript")} title="Superscript">x<sup>2</sup></button>

      <select onChange={(e) => applyCommand("fontSize", e.target.value)} title="Text Size">
        <option value="">Size</option>
        <option value="1">Tiny</option>
        <option value="3">Normal</option>
        <option value="5">Large</option>
        <option value="7">Huge</option>
      </select>

      <input
        type="color"
        title="Text Color"
        onChange={(e) => applyCommand("foreColor", e.target.value)}
      />

      {/* Alignment Buttons */}
      <button onClick={() => applyCommand("justifyLeft")} title="Align Left">⬅️</button>
      <button onClick={() => applyCommand("justifyCenter")} title="Align Center">↔️</button>
      <button onClick={() => applyCommand("justifyRight")} title="Align Right">➡️</button>
      <button onClick={() => applyCommand("justifyFull")} title="Justify Full">🔲</button>
    </div>
  );
}

export default FormattingToolbar;

