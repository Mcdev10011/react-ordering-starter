import { useEffect, useState } from "react";
import Pizza from "./Pizza";

const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function Order() {
  // const pizzaType = "pepperoni";
  // const pizzaSize = "M";
  const [pizzaTypes, setPizzaTypes] = useState([]); // start with nothing
  const [pizzaType, setPizzaType] = useState("pepperoni");
  const [pizzaSize, setPizzaSize] = useState("M");
  const [loading, setLoading] = useState(true); //true, show user spinner. false, show availible content

  let price, selectedPizza;

  if (!loading) {
    selectedPizza = pizzaTypes.find((pizza) => pizzaType === pizza.id); // correct pizza object
  //  console.log("selected pizza:", selectedPizza, "selected Size:", pizzaSize);
   // price = intl.format(selectedPizza.sizes[pizzaSize]) // inside selectedPizza object, go to size prop, go to selected size 
   const sizePrice = selectedPizza?.sizes?.[pizzaSize];
  price = sizePrice != null ? intl.format(sizePrice) : "";

  }
  

  async function fetchPizzaTypes() {
    //await new Promise((resolve)=> setTimeout(resolve, 10000))

    const pissaRes = await fetch("/api/pizzas");
    const pizzaJson = await pissaRes.json();
    setPizzaTypes(pizzaJson); // changing the state, which if Effect watches for any change will spam fetch.
    // changing the state -> causes a rerender -> schedules an Effect (loop of death)
    setLoading(false);
  }
  // will run every time the component is rendered --- fetchPizzaTypes()
  // Effect's are used when you only want to run something ONCE, when the component first loads
  useEffect(() => {
    fetchPizzaTypes(); 
  }, []); // run once and dont track any variables, so dont run again. second param is your dependent state.
  // if inside of your Efect you refer to a piece of state you should track it inside your dependent state.

  return (
    <div className="order">
      <h2>Create Order</h2>


      <form>
        <div>
          <div>
            <label htmlFor="pizza-type">Pizza Type</label>
            <select
             id="pizza-type"
              name="pizza-type"
              value={pizzaType}
              onChange={(e) => setPizzaType(e.target.value)}
              disabled={loading || !pizzaTypes.length}
            >
                {loading ? (
                    <option>Loading...</option>
                ) : (
                    pizzaTypes.map((pizza) => {
                      // console.log("Every PIzza data:", pizza.id," | ",pizza.name)
                       return (
                       <option key={pizza.id} value={pizza.id}>
                        {pizza.name}
                        </option>
                        );
                      })
                    )}
            </select>
          </div>

          <div>
    
            <div>
                    <legend>Pizza Size </legend>

              <span>
                <input
                  checked={pizzaSize === "S"}
                  type="radio"
                  name="pizza-size"
                  value="S"
                  id="pizza-s"
                  onChange={(e) => setPizzaSize(e.target.value)}
                />
                <label htmlFor="pizza-s">Small</label>
              
              </span>
              <span>
               
                <input
                  checked={pizzaSize === "M"}
                  type="radio"
                  name="pizza-size"
                  value="M"
                  id="pizza-m"
                  onChange={(e) => setPizzaSize(e.target.value)} 
                />
                 <label htmlFor="pizza-m">Medium</label>
                
              </span>
              <span>
               
                <input
                  checked={pizzaSize === "L"}
                  type="radio"
                  name="pizza-size"
                  value="L"
                  id="pizza-l"
                  onChange={(e) => setPizzaSize(e.target.value)} 
                />
                 <label htmlFor="pizza-l">Large</label>
              </span>          
            </div>
          </div>

          <button type="submit">Add to Cart</button>
          <div className="order-pizza">
            <Pizza
              name={selectedPizza?.name ?? "The Pepperoni Pizza"}
              description={selectedPizza?.description ?? "Mozzarella Cheese, Pepperoni"}
              image={selectedPizza?.image ?? "/public/pizzas/pepperoni.webp"}
            />
            <p>{price}</p>
          </div>
        </div>
      </form>
    </div>
  );
}