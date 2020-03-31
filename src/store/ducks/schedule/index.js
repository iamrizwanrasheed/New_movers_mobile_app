/* eslint-disable no-unused-vars */
/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
import produce from "immer";
import { createActions, createReducer } from "reduxsauce";
import INITIAL_STATE from "./initial_state";

export const { Types, Creators } = createActions({
  open_month_view: ["data_open_month_view"]
});

/**
 * Created handle reducers
 */

const open_month_view = (state = INITIAL_STATE, action) =>
  produce(state, draft => {
    draft.openMonthView = action.data_open_month_view;
  });

/**
 * Created reducers
 */
export default createReducer(INITIAL_STATE, {
  [Types.OPEN_MONTH_VIEW]: open_month_view
});
