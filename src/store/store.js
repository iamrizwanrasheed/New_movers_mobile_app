import { applyMiddleware, combineReducers, createStore } from "redux";
import logger from "redux-logger";
import thunk from "redux-thunk";

// Navigation
import companyReducer from "../reducers/companyReducer";
import loginReducer from "../reducers/loginReducer";
import movesReducer from "../reducers/movesReducer";
import statementReducer from "../reducers/statementReducer";
import moveDetailReducer from "../reducers/moveDetailReducer";

// Middleware
const middleware = () => applyMiddleware(thunk); // logger

export default createStore(
  combineReducers({
    company: companyReducer,
    login: loginReducer,
    moves: movesReducer,
    statement: statementReducer,
    moveDetail: moveDetailReducer
  }),
  middleware()
);
