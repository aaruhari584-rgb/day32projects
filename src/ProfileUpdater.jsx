import React, { useState } from "react";

function ProfileUpdater() {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");

  return (
    <div>
      <h2>Live Profile Updater</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <hr />

      <h3>Profile Details</h3>

      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>

    </div>
  );
}

export default ProfileUpdater;