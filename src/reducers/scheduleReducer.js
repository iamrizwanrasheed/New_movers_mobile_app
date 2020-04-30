import {
  OPENMONTHVIEW,
  SHOW_AVAILABILITY_MOVER_TIME,
  AVAILABILITY_MOVER_TIME,
  DELETE_AVAILABILITY_MOVER_TIME,
  OPEN_TRUCKS,
  SCHEDULE_TRUCK_SELECT
} from "../constants/schedule";

const initialState = {
  openMonthView: false,
  showMoverTimeAvailable: false,
  allDates: [],
  truckModalStatus: false,
  profileInTruck: {}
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
    case OPEN_TRUCKS:
      return {
        ...state,
        truckModalStatus: !action.truckModalStatus
      };
    case SCHEDULE_TRUCK_SELECT:
      return {
        ...state,
        profileInTruck: action.profileInTruck
      };
    default:
      return state;
  }
}
