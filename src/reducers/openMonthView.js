import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME
} from "../constants/OpenMonthView";

const initialState = {
  openMonthView: false,
  showMoverTimeAvailable: false
};

export default function openMonthViewReducer(state = initialState, action) {
  switch (action.type) {
    case OPENMONTHVIEW:
      return {
        ...state,
        openMonthView: action.openMonthView
      };
    case SHOW_AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        showMoverTimeAvailable: action.showMoverTimeAvailable
      };
    default:
      return state;
  }
}
