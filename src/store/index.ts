import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { legacy_createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import logger from "redux-logger";
import userReducer from "./userSlice";
import productsReducer from "./productsSlice";
import legacyReducer from "./legacyReducer";

const rootReducer = combineReducers({
  user: userReducer,
  products: productsReducer,
  legacy: legacyReducer,
});

// Redux Toolkit store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

// Classic Redux store (for legacy usage)
// TypeScript type workaround for legacy middleware
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const legacyStore = legacy_createStore(
  rootReducer,
  applyMiddleware(thunk as any, logger as any)
);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
