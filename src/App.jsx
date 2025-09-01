import { useReducer } from "react";
import "./App.css";

const initialState = {
  balance: 0,
  loan: 0,
  isActive: false,
};

function reducer(state, action) {
  if (!state.isActive && action.type != "openAccount") return state;
  switch (action.type) {
    case "openAccount": {
      if (state.isActive) return state;
      return { ...state, isActive: true, balance: 500 };
    }
    case "deposit": {
      if (!state.isActive) return state;
      return { ...state, balance: state.balance + 150 };
    }
    case "withdraw": {
      if (!state.isActive && state.balance < 50) return state;
      return { ...state, balance: state.balance - 50 };
    }
    case "getLoan": {
      if (!state.isActive && state.loan > 0) return state;
      return {
        ...state,
        balance: state.balance + 5000,
        loan: 5000,
      };
    }
    case "payLoan": {
      if (!state.isActive && state.balance < state.loan) return state;
      return {
        ...state,
        isActive: true,
        balance: state.balance - state.loan,
        loan: 0,
      };
    }
    case "closeAccount": {
      if (!state.isActive && state.balance !== 0 && state.loan !== 0)
        return state;
      return { ...initialState };
    }
  }
}

function App() {
  const [{ balance, loan, isActive }, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div className="App">
      <h1>useReducer Bank Account</h1>
      <p>Balance: {balance}</p>
      <p>Loan: {loan}</p>

      <p>
        <button
          onClick={() =>
            dispatch({
              type: "openAccount",
            })
          }
          disabled={isActive}
        >
          Open account
        </button>
      </p>
      <p>
        <button
          onClick={() =>
            dispatch({
              type: "deposit",
            })
          }
          disabled={!isActive}
        >
          Deposit 150
        </button>
      </p>
      <p>
        <button
          onClick={() =>
            dispatch({
              type: "withdraw",
            })
          }
          disabled={!isActive}
        >
          Withdraw 50
        </button>
      </p>
      <p>
        <button
          onClick={() =>
            dispatch({
              type: "getLoan",
            })
          }
          disabled={!isActive || loan !== 0}
        >
          Request a loan of 5000
        </button>
      </p>
      <p>
        <button
          onClick={() =>
            dispatch({
              type: "payLoan",
            })
          }
          disabled={loan === 0 || balance < loan}
        >
          Pay loan
        </button>
      </p>
      <p>
        <button
          onClick={() =>
            dispatch({
              type: "closeAccount",
            })
          }
          disabled={!isActive || loan !== 0 || balance !== 0}
        >
          Close account
        </button>
      </p>
    </div>
  );
}

export default App;
