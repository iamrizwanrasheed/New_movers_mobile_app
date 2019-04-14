import { applyMiddleware, combineReducers, createStore } from "redux";
import logger from "redux-logger";
import thunk from "redux-thunk";

// Navigation
import loginReducer from "../reducers/loginReducer";
import movesReducer from "../reducers/movesReducer";
import moveDetailReducer from "../reducers/moveDetailReducer";

// Middleware
const middleware = () => {
  return applyMiddleware(thunk, logger);
};

export default createStore(
  combineReducers({
    login: loginReducer,
    moves: movesReducer,
    moveDetail: moveDetailReducer
  }),
  middleware()
);
