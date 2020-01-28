/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  login_request: ["data"],
  login_success: ["data"],
  login_error: ["error"],
  login_failure: ["reason"]
});

/**
 * Created handle reducers
 */

const login_request = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = true;
  });

const login_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = false;
  });

const login_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.errorLogin = action.error;
    draft.isFetching = false;
  });

const login_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.errorLogin = action.reason;
    draft.isFetching = false;
  });

/**
 * Created reducers
 */
export default createReducer(INITIAL_STATE, {
  [Types.LOGIN_REQUEST]: login_request,
  [Types.LOGIN_SUCCESS]: login_success,
  [Types.LOGIN_ERROR]: login_error,
  [Types.LOGIN_FAILURE]: login_failure
});
