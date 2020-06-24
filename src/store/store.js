import { applyMiddleware, combineReducers, createStore } from "redux";
// import logger from "redux-logger";
import thunk from "redux-thunk";

// Navigation
import companyReducer from "../reducers/companyReducer";
import headerReducer from "../reducers/headerMoves";
import loginReducer from "../reducers/loginReducer";
import moveDetailReducer from "../reducers/moveDetailReducer";
import movesReducer from "../reducers/movesReducer";
import myMovesReducer from "../reducers/myMoveReducer";
import pastMovesReducer from "../reducers/pastMoveReducer";
import statementReducer from "../reducers/statementReducer";
import scheduleReducer from "../reducers/scheduleReducer";
import userReducer from "../reducers/userReducer";

// Middleware
const middleware = () => applyMiddleware(thunk); // logger

export default createStore(
  combineReducers({
    company: companyReducer,
    headerReducer,
    login: loginReducer,
    moveDetail: moveDetailReducer,
    moves: movesReducer,
    myMove: myMovesReducer,
    pastMove: pastMovesReducer,
    statement: statementReducer,
    schedule: scheduleReducer,
    user: userReducer
  }),
  middleware()
);
