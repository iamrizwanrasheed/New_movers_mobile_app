import {
  AVAILABILITY_MOVER_TIME,
  CHANGE_PROFILES_MOVES,
  CHANGE_PROFILES_STAFF,
  CHANGE_PROFILES_TRUCK,
  DELETE_AVAILABILITY_MOVER_TIME,
  LOADING_AVAILABLE,
  OPEN_MONTH_VIEW,
  OPEN_TRUCKS,
  SCHEDULE_TRUCK_SELECT,
  SHOW_AVAILABILITY_MOVER_TIME
} from "../constants/schedule";

const initialState = {
  openMonthView: false,
  showMoverTimeAvailable: false,
  allDates: [],
  truckModalStatus: false,
  profileScheduleSelected: {},
  profilesMovers: [],
  profilesStaff: [],
  profilesTruck: [],
  typesProfiles: [
    {
      icon: "truck",
      name: "Trucks"
    },
    {
      icon: "people-carry",
      name: "Movers"
    },
    {
      icon: "user-alt",
      name: "Staff"
    }
  ],
  loadingAvailable: false
};

export default function openMonthViewReducer(state = initialState, action) {
  switch (action.type) {
    case AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        allDates: action.payload.allDates
      };

    case CHANGE_PROFILES_MOVES:
      return {
        ...state,
        profilesMovers: action.profilesMoves
      };

    case CHANGE_PROFILES_STAFF:
      return {
        ...state,
        profilesStaff: action.profilesStaff
      };

    case LOADING_AVAILABLE:
      return {
        ...state,
        loadingAvailable: action.loading
      };

    case CHANGE_PROFILES_TRUCK:
      return {
        ...state,
        profilesTruck: action.profilesTruck
      };

    case DELETE_AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        allDates: [
          ...state.allDates.slice(0, action.ocupationIndex),
          ...state.allDates.slice(action.ocupationIndex + 1)
        ]
      };

    case OPEN_MONTH_VIEW:
      return {
        ...state,
        openMonthView: action.openMonthView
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

    case SHOW_AVAILABILITY_MOVER_TIME:
      return {
        ...state,
        showMoverTimeAvailable: action.showMoverTimeAvailable
      };

    default:
      return state;
  }
}
