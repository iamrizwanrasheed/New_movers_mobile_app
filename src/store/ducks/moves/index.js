/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  moves_request: ["data"],
  moves_success: ["payload"],
  moves_error: ["error"],
  moves_failure: ["reason"]
});

/**
 * Created handle reducers
 */

const moves_request = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = true;
    draft.data = [];
  });

const moves_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = false;
    (draft.data = action.payload.data),
      (draft.firstTodayIndex = action.payload.firstTodayIndex),
      (draft.isFetching = false),
      (draft.error = null);
  });

const moves_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = action.error;
    draft.isFetching = false;
  });

const moves_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.error = "Server Error";
    draft.isFetching = false;
  });

/**
 * Created reducers
 */
export default createReducer(INITIAL_STATE, {
  [Types.MOVES_REQUEST]: moves_request,
  [Types.MOVES_SUCCESS]: moves_success,
  [Types.MOVES_ERROR]: moves_error,
  [Types.MOVES_FAILURE]: moves_failure
});
