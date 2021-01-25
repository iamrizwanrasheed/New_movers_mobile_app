import { applyMiddleware, combineReducers, createStore } from "redux";
// import logger from "redux-logger";
import thunk from "redux-thunk";

// Navigation
import companyReducer from "../reducers/companyReducer";
import headerReducer from "../reducers/headerMoves";
import loginReducer from "../reducers/loginReducer";
import moveDetailReducer from "../reducers/moveDetailReducer";
import leadsMovesReducer from "../reducers/leadsMovesReducer";
import completeMovesReducer from "../reducers/completeMovesReducer";
import bookedMovesReducer from "../reducers/bookedMovesReducer";
import statementReducer from "../reducers/statementReducer";
import scheduleReducer from "../reducers/scheduleReducer";
import userReducer from "../reducers/userReducer";
import profileReducer from "../reducers/profileReducer";
import chatMessagesReducer from '../reducers/chatMessagesReducer';
import notificationsReducer from '../reducers/notificationsReducer';

// Middleware
const middleware = () => applyMiddleware(thunk); // logger

export default createStore(
  combineReducers({
    company: companyReducer,
    headerReducer,
    login: loginReducer,
    moveDetail: moveDetailReducer,
    leadsMoves: leadsMovesReducer,
    completeMoves: completeMovesReducer,
    bookedMoves: bookedMovesReducer,
    statement: statementReducer,
    schedule: scheduleReducer,
    user: userReducer,
    profile: profileReducer,
    chatMessages: chatMessagesReducer,
    notifications: notificationsReducer
  }),
  middleware()
);
