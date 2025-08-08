import React from "react"; // vite will take care of pluggin in react now instead of valilla scripts in html 
import {createRoot} from "react-dom"; 


const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

const App = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Padre Gino's"),
    React.createElement(Pizza, {
      name: "The pepperoni Pizza",
      description: "some dope shit yo",
    }),
    React.createElement(Pizza, {
      name: "Americano Pizza",
      description: "French fries on your Pizza???",
    }),
    React.createElement(Pizza, {
      name: "Hawiian Pizza",
      description: "ONLY correct choice here",
    }),
  ]);
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(React.createElement(App));
