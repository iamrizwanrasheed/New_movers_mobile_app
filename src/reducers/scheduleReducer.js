import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME,
  AVAILABILITY_MOVER_TIME,
  DELETE_AVAILABILITY_MOVER_TIME
} from "../constants/schedule";

const initialState = {
  openMonthView: false,
  showMoverTimeAvailable: false,
  arrayOccupation: []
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
    case AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        arrayOccupation: action.arrayOccupation
      };
    case DELETE_AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        arrayOccupation: [
          ...state.arrayOccupation.slice(0, action.ocupationIndex),
          ...state.arrayOccupation.slice(action.ocupationIndex + 1)
        ]
      };
    default:
      return state;
  }
}
