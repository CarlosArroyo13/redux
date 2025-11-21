import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './02-con-react';
import reportWebVitals from './reportWebVitals';
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    state: (state = 0, action) => {
      switch (action.type) {
        case "incrementar":
          return state + 5
        case "decrementar":
          return state - 30
        case "set":
          return action.payload
        case "valor":
          return action.payload
        case "otroValor":
          return action.payload
        default: return state
      }
    }
  },
})

/**
 * Como podras observar el payload controla el valor del estado
 * y con el switch puedes tomar la el action correspondiente
 * para ir cambiando el valor ademas. Observa desde la consola el
 * siguiente ejemplo.
 */
store.dispatch({ type: "valor", payload: 200 })
store.dispatch({ type: "otroValor", payload: 300 })
store.dispatch({ type: "decrementar" })
store.dispatch({ type: "incrementar" })
store.dispatch({ type: "set", payload: 18 })
// El valor por default siempre devuelve el ultimo estado cuando la acción no coincide
store.dispatch({ type: "neutral", payload: 1000 })
console.log(store.getState())

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
