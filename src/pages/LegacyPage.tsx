import React from "react";
import { useAppSelector } from "../store/hooks";
import { useDispatch } from "react-redux";

export default function LegacyPage() {
  const value = useAppSelector((state) => state.legacy.value);
  const dispatch = useDispatch();

  return (
    <div className="form-container">
      <h2>Classic Redux Counter</h2>
      <div className="counter-section">
        <div className="counter-display">
          <span className="counter-label">Current Count:</span>
          <span className="counter-value">{value}</span>
        </div>
        <div className="counter-description">
          <p>
            This counter demonstrates classic Redux patterns with action types
            and reducers.
          </p>
        </div>
        <div className="button-group">
          <button
            onClick={() => dispatch({ type: "INCREMENT" })}
            className="form-button counter-btn increment"
          >
            Add One
          </button>
          <button
            onClick={() => dispatch({ type: "DECREMENT" })}
            className="form-button counter-btn decrement"
          >
            Subtract One
          </button>
        </div>
        <div className="counter-actions">
          <button
            onClick={() => {
              for (let i = 0; i < 5; i++) {
                dispatch({ type: "INCREMENT" });
              }
            }}
            className="form-button secondary"
          >
            Plus Five
          </button>
          <button
            onClick={() => {
              for (let i = 0; i < 10; i++) {
                dispatch({ type: "DECREMENT" });
              }
            }}
            className="form-button secondary"
          >
            Minus Ten
          </button>
        </div>
      </div>
    </div>
  );
}
