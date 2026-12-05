import React from "react";

export default function FigmaIcon(props) {
  return (
    <svg
      className={props.className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M8 0a4 4 0 0 0 0 8h4V0H8Z" />
      <path d="M12 0h4a4 4 0 1 1 0 8h-4V0Z" />
      <path d="M8 8a4 4 0 0 0 0 8h4V8H8Z" />
      <path d="M16 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" />
      <path d="M8 16a4 4 0 1 0 4 4v-4H8Z" />
    </svg>
  );
}
