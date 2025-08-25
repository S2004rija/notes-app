// src/components/RichTextarea.js
import React, { useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import "./RichTextarea.css";

const RichTextarea = forwardRef(({ value, onChange, placeholder, id }, ref) => {
  const divRef = useRef(null);

  useEffect(() => {
    if (divRef.current && divRef.current.innerHTML !== value) {
      divRef.current.innerHTML = value;
    }
  }, [value]);

  useImperativeHandle(ref, () => ({
    focus: () => {
      divRef.current?.focus();
    },
    getElement: () => divRef.current,
  }));

  const handleInput = (e) => {
    onChange(e.currentTarget.innerHTML);
  };

  return (
    <div
      id={id}
      className="rich-textarea"
      contentEditable
      ref={divRef}
      onInput={handleInput}
      data-placeholder={placeholder}
      suppressContentEditableWarning={true}
    />
  );
});

export default RichTextarea;
