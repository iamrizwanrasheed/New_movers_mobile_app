import {
  ESTIMATORS_IDS,
  STAFF_AND_MEMBERS,
  TRUCK_BOOKED,
  BOOKED_MOVES
} from "../constants/moves";

const initialState = {
  data: [],
  isFetching: false,
  error: false,
  pageNumber: 1,
  notCall: false,
  staffAndMovers: [],
  estimatorIds: [],
  truckBooked: []
};

export default function bookedMovesReducer(state = initialState, action) {
  if (action.item === BOOKED_MOVES) {
    switch (action.type) {
      case ESTIMATORS_IDS:
        return {
          ...state,
          estimatorIds: action.estimatorIds
        };
      case STAFF_AND_MEMBERS:
        console.log("entre");
        return {
          ...state,
          staffAndMovers: action.staffAndMembers
        };
      case TRUCK_BOOKED:
        return {
          ...state,
          truckBooked: action.truckBooked
        };
      case "NOT_CALL":
        return {
          ...state,
          notCall: true
        };
      case "FETCHING_DATA":
        return {
          ...state,
          data: [],
          isFetching: true,
          pageNumber: 1,
          notCall: false
        };
      case "FETCHING_DATA_SUCCESS":
        return {
          ...state,
          data: action.data,
          firstTodayIndex: action.firstTodayIndex,
          isFetching: false,
          error: null
        };
      case "FETCHING_DATA_SCROLL_SUCCESS":
        return {
          ...state,
          data: [...state.data, ...action.data],
          pageNumber: state.pageNumber + 1
        };
      case "FETCHING_DATA_ERROR":
        return {
          ...state,
          error: action.error,
          isFetching: false
        };
      case "FETCHING_DATA_FAILURE":
        return {
          ...state,
          error: "Server Error",
          isFetching: false
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
