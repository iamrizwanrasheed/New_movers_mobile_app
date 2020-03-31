/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  statement_request: ["data"],
  statement_success: ["payload"],
  statement_error: ["error"],
  statement_failure: ["reason"]
});

/**
 * Created handle reducers
 */

const statement_request = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = true;
    draft.data = [];
  });

const statement_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = false;
    draft.data = action.payload.data;
    draft.firstTodayIndex = action.payload.firstTodayIndex;
    draft.isFetching = false;
    draft.error = null;
  });

const statement_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = action.error;
    draft.isFetching = false;
  });

const statement_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = "Server Error";
    draft.isFetching = false;
  });

/**
 * Created reducers
 */
export default createReducer(INITIAL_STATE, {
  [Types.STATEMENT_REQUEST]: statement_request,
  [Types.STATEMENT_SUCCESS]: statement_success,
  [Types.STATEMENT_ERROR]: statement_error,
  [Types.STATEMENT_FAILURE]: statement_failure
});
