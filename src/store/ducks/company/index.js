/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  company_request: ["data"],
  company_success: ["data"],
  company_error: ["error"],
  company_failure: ["reason"]
});

/**
 * Created handle reducers
 */

const company_request = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = true;
  });

const company_success = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.isFetching = false;
    draft.urlCompany = action.data;
  });

const company_error = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.errorCompany = action.error;
    draft.isFetching = false;
  });

const company_failure = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.errorCompany = action.reason;
    draft.isFetching = false;
  });

/**
 * Created reducers
 */
export default createReducer(INITIAL_STATE, {
  [Types.COMPANY_REQUEST]: company_request,
  [Types.COMPANY_SUCCESS]: company_success,
  [Types.COMPANY_ERROR]: company_error,
  [Types.COMPANY_FAILURE]: company_failure
});
