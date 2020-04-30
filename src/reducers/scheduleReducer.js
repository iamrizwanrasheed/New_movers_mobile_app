import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME,
  AVAILABILITY_MOVER_TIME,
  DELETE_AVAILABILITY_MOVER_TIME,
  LOADING_AVAILABLE
} from "../constants/schedule";

const initialState = {
  openMonthView: false,
  showMoverTimeAvailable: false,
  allDates: [],
  loadingAvailable: false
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
    case LOADING_AVAILABLE:
      return {
        ...state,
        loadingAvailable: action.loading
      };
    case AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        allDates: action.payload.allDates
      };
    case DELETE_AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        allDates: [
          ...state.allDates.slice(0, action.ocupationIndex),
          ...state.allDates.slice(action.ocupationIndex + 1)
        ]
      };
    default:
      return state;
  }
}
