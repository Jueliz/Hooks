import react, {useState} from 'react';
const Counter = () => {

const [counter, setCount] = useState(0);

const increment = () => {
  setCount(counter + 1);
}

const decrement = () => {
  setCount(counter - 1);
}

const reset = () => {
  setCount(0)
}

  return(
    <div className = "counter-container">
      <p className="count">{counter}</p>
      <button className = "btn" onClick = {increment}>Increment</button>
      <button className = "btn" onClick = {decrement}>Decrement</button>
      <button className = "btn" onClick = {reset}>Reset</button>
    </div>
  );
}

export default Counter;