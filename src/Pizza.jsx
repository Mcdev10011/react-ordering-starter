//import React from "react"
// const Pizza = (props) => {
//   return React.createElement("div", {}, [
//     React.createElement("h1", {}, props.name),
//     React.createElement("p", {}, props.description),
//   ]);
// };

const Pizza = (props) => {

    //* this runs SOO mcuh, its constantly rerendering so we want to keep it very preformant
    //* inside of the render path so it doesnt slow down your DOM rendering
    return (
        <div className="pizza"> 
            <h1>{props.name}</h1>

            <p>{props.description}</p>
            <img src={props.image} alt={props.name}></img>
        </div>
    ) 
}
export default Pizza;