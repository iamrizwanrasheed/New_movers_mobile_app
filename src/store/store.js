import { applyMiddleware, combineReducers, createStore, compose } from "redux";
// import logger from "redux-logger";
import thunk from "redux-thunk";
// import tron from "../config/ReactotronConfig"
// import { composeWithDevTools } from 'redux-devtools-extension';
import Reactotron from 'reactotron-react-native';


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
// const middleware = () => applyMiddleware(thunk); // logger


const middleware = [thunk];
let composed = applyMiddleware(...middleware);
const createdEnhancer = Reactotron.createEnhancer();

if (__DEV__) {  
    // middleware.push(createLogger());
    composed = compose(
        applyMiddleware(...middleware),
        createdEnhancer
    );
}

const reducers = combineReducers({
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
})
export default store = createStore(reducers, composed);



// export default createStore(reducers, composed)

