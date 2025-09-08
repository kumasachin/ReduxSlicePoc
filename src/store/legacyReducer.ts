import type { AnyAction } from "redux";

interface LegacyState {
  value: number;
}

const initialState: LegacyState = {
  value: 0,
};

export default function legacyReducer(
  state = initialState,
  action: AnyAction
): LegacyState {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, value: state.value + 1 };
    case "DECREMENT":
      return { ...state, value: state.value - 1 };
    default:
      return state;
  }
}
