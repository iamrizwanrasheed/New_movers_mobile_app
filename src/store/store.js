import { applyMiddleware, combineReducers, createStore } from "redux";
// import logger from "redux-logger";
import thunk from "redux-thunk";

// Navigation
import companyReducer from "../reducers/companyReducer";
import loginReducer from "../reducers/loginReducer";
import movesReducer from "../reducers/movesReducer";
import pastMovesReducer from "../reducers/pastMoveReducer";
import statementReducer from "../reducers/statementReducer";
import moveDetailReducer from "../reducers/moveDetailReducer";
import scheduleReducer from "../reducers/scheduleReducer";
import userReducer from "../reducers/userReducer";
import profileReducer from "../reducers/profileReducer";

// Middleware
const middleware = () => applyMiddleware(thunk); // logger

export default createStore(
  combineReducers({
    company: companyReducer,
    login: loginReducer,
    moves: movesReducer,
    pastMove: pastMovesReducer,
    statement: statementReducer,
    moveDetail: moveDetailReducer,
    schedule: scheduleReducer,
    user: userReducer,
    profile: profileReducer
  }),
  middleware()
);
