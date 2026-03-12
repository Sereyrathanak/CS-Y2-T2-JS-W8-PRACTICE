import React from "react";

export default function StuffForm({ onAddStuff }) {
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddStuff({ name, price: parseFloat(price) });
    setName("");
    setPrice("");
  };

  return (
    <form className="stuff-form" onSubmit={handleSubmit}>
      <p>Stuff name</p>
      <input
        type="text"
        placeholder="Banana"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <p>Stuff price</p>
      <input
        type="number"
        placeholder="15"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />

      <button type="submit">Add Stuff</button>
    </form>
  );
}