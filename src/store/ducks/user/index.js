/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  // user_request: ["data"],
  user_success: ["data"]
  // user_error: ["error"],
  // user_failure: ["reason"]
});

/**
 * Created handle reducers
 */

// const user_request = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {
//     draft.isFetching = true;
//   });

const user_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.user = action.data;
  });

// const user_error = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {
//     draft.errorUser = action.error;
//     draft.isFetching = false;
//   });

// const user_failure = (state = INITIAL_STATE, action) =>
//   produce(state, draft => {
//     draft.errorUser = action.reason;
//     draft.isFetching = false;
//   });

/**
 * Created reducers
 */
export default createReducer(INITIAL_STATE, {
  // [Types.USER_REQUEST]: user_request,
  [Types.USER_SUCCESS]: user_success
  // [Types.USER_ERROR]: user_error,
  // [Types.USER_FAILURE]: user_failure
});
