/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  past_moves_request: ["data"],
  past_moves_success: ["payload"],
  past_moves_error: ["error"],
  past_moves_failure: ["reason"]
});

/**
 * Created handle reducers
 */

const past_moves_request = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = true;
    draft.data = [];
  });

const past_moves_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = false;
    (draft.data = action.payload.data),
      (draft.firstTodayIndex = action.payload.firstTodayIndex),
      (draft.isFetching = false),
      (draft.error = null);
  });

const past_moves_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = action.error;
    draft.isFetching = false;
  });

const past_moves_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = "Server Error";
    draft.isFetching = false;
  });

/**
 * Created reducers
 */
export default createReducer(INITIAL_STATE, {
  [Types.PAST_MOVES_REQUEST]: past_moves_request,
  [Types.PAST_MOVES_SUCCESS]: past_moves_success,
  [Types.PAST_MOVES_ERROR]: past_moves_error,
  [Types.PAST_MOVES_FAILURE]: past_moves_failure
});
