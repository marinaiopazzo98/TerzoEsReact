import React from "react";

export const Age = ({ age }) => {
  return <p>La tua età è: {age}</p>;
};

export const Message = ({ age }) => {
  return <p>{age > 18 ? `La tua età è: ${age}` : "Sei molto giovane!"}</p>;
};

export const Welcome = ({ name, age }) => {
  return (
    <div>
      <p>Benvenuto, {name}!</p>

      {age > 18 && <Age age={age} />}

      {age != null && <Age age={age} />}

      {age > 18 && age < 65 && <Age age={age} />}

      {age > 18 && name === "John" && <Age age={age} />}

      <Message age={age} />
    </div>
  );
};

export default Welcome;
