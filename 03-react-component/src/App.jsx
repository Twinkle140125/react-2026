// import React from "react";
import "./App.css";
import Card from "./components/Card.jsx";
import users from "./data.js";

const App = () => {
  function handleClick() {
    alert("You've gained 1 follower !!!");
  }

  return (
    <>
      <h1>React Components</h1>
      <div className="container">
        {users.map((user) => (
          <Card
            key={user.id}
            name={user.name}
            dob={user.dob}
            src={user.src}
            click={() => handleClick(user.name)}
          />
        ))}
        {/* <Card
          name={"Pramod"}
          dob={"21.08.2001"}
          click={handleClick}
          src="https://avatars.githubusercontent.com/u/260583895?v=4"
        />
        <Card />
        <Card />
        <Card /> */}
      </div>
    </>
  );
};

export default App;