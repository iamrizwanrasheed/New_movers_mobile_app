import { OPENMONTHVIEW } from "../constants/OpenMonthView";

const initialState = {
  openMonthView: false
};

export default function openMonthViewReducer(state = initialState, action) {
  switch (action.type) {
    case OPENMONTHVIEW:
      return {
        ...state,
        openMonthView: action.openMonthView
      };
    default:
      return state;
  }
}
