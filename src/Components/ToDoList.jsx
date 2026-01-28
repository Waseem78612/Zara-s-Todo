import React from "react";

export default function ToDoList() {
  const person = {
    name: "Gregorio Y. Zara",
    theme: {
      backgroundColor: "black",
      color: "pink",
    },
  };
  return (
    <div
      style={{
        ...person.theme,
        padding: "20px",
        width: "400px",
        textAlign: "start",
        borderRadius: "8px",
      }}
    >
      <h1>{person.name}'s Todos </h1>
      <img
        style={{ borderRadius: "50%" }}
        className="avatar"
        src="https://i.imgur.com/7vQD0fPs.jpg"
        alt="Gregorio Y. Zara"
      />
      <ul style={{ marginLeft: "-22px" }}>
        <li>Improve the videophone</li>
        <li>Prepare aeronautics lectures</li>
        <li>Work on the alcohol-fuelled engine</li>
      </ul>
    </div>
  );
}
