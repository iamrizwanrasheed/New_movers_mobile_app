/* eslint-disable import/prefer-default-export */
/* eslint-disable no-console */
/* eslint-disable no-undef */
// this will not be used for now

import { createStore, applyMiddleware, compose } from "redux";
// import { createLogger } from "redux-logger";
import createSagaMiddleware from "redux-saga";

// Imports: Redux Root Reducer
import rootReducer from "./ducks/rootReducer";

// Imports: Redux Root Saga
import rootSaga from "./ducks/rootSaga";

const sagaMonitor = __DEV__ ? console.tron.createSagaMonitor() : null;

// Middleware: Redux Saga
const sagaMiddleware = __DEV__
  ? createSagaMiddleware({ sagaMonitor })
  : createSagaMiddleware();

// Redux: Store
const enhacer = __DEV__
  ? compose(
      console.tron.createEnhancer(),
      applyMiddleware(sagaMiddleware) // createLogger()
    )
  : applyMiddleware(sagaMiddleware);

const store = createStore(rootReducer, enhacer);

// Middleware: Redux Saga
sagaMiddleware.run(rootSaga);

// Exports
export default store;
