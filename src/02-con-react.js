import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"

export const reducer = (state = 0, action) => {
  switch (action.type) {
    case "Incrementar":
      return state + 1
    case "Decrementar":
      return state - 1
    case "Set":
      return action.payload
    default:
      return state
  }
}

function App() {
  const dispatch = useDispatch()
  const [valor, setValor] = useState("")
  const state = useSelector(state => state)
  console.log(state)

  const set = () => {
    dispatch({type: "Set", payload: valor})
    setValor("")
  }

  return (
   <div>
    <p>Contador: {state}</p>
    <button onClick={() => dispatch({type: "Incrementar"})}>Incrementar</button>
    <button onClick={() => dispatch({type: "Decrementar"})}>Decrementar</button>
    <button onClick={set}>Set</button>
    <input value={valor} onChange={e => setValor(Number(e.target.value))}/>
   </div>
  );
}

export default App;
