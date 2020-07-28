/* eslint-disable no-case-declarations */
/* eslint-disable prefer-const */
import {
  CLEAN_LEADS,
  FILTERS_LEADS,
  CLEAN_BOOKED,
  FILTERS_BOOKED,
  CLEAN_COMPLETE,
  FILTERS_COMPLETE,
  LOADING_STATUS_SEARCH_IN_HEADER,
  TYPE_SEARCH,
  SEARCH_INPUT,
  ESTIMATORS_IDS,
  STAFF_AND_MEMBERS,
  TRUCK_BOOKED
} from "../constants/headersInput";

const initialState = {
  headerType: "",
  headerInput: "",
  staffAndMovers: [],
  estimatorIds: [],
  truckBooked: [],
  //
  lead: "",
  isLead: false,
  estimator: "",
  quote: false,
  salesFlag: false,
  //
  booked: "",
  crewMember: "",
  loadingBooked: false,
  isBooked: false,
  unconfirmedBy: "",
  truck: "",
  cancelledMoves: false,
  operationsFlag: false,
  //
  complete: "",
  isComplete: false,
  loadingComplete: false,
  review: "",
  unpaid: false,
  accoutingFlag: false,
  supportFlag: false
};

export default function headerReducer(state = initialState, action) {
  if (action.item === "HEADER") {
    switch (action.type) {
      case ESTIMATORS_IDS:
        return {
          ...state,
          estimatorIds: action.estimatorIds
        };
      case STAFF_AND_MEMBERS:
        return {
          ...state,
          staffAndMovers: action.staffAndMembers
        };
      case TRUCK_BOOKED:
        return {
          ...state,
          truckBooked: action.truckBooked
        };
      case SEARCH_INPUT:
        let { inputForSearch } = action.payload;

        if (action.payload.type === "lead") {
          return {
            ...state,
            headerInput: inputForSearch,
            lead: inputForSearch
          };
        }

        if (action.payload.type === "booked") {
          return {
            ...state,
            headerInput: inputForSearch,
            booked: inputForSearch
          };
        }

        if (action.payload.type === "complete") {
          return {
            ...state,
            headerInput: inputForSearch,
            complete: inputForSearch
          };
        }
        return state;
      case CLEAN_LEADS:
        return {
          ...state,
          lead: "",
          isLead: false,
          estimator: "",
          quote: false,
          salesFlag: false
        };
      case FILTERS_LEADS:
        return {
          ...state,
          [action.dataFilter.name]: action.dataFilter.value
        };
      case CLEAN_BOOKED:
        return {
          ...state,
          booked: "",
          isBooked: false,
          crewMember: "",
          unconfirmedBy: "",
          truck: "",
          cancelledMoves: false,
          operationsFlag: false
        };
      case FILTERS_BOOKED:
        return {
          ...state,
          [action.dataFilter.name]: action.dataFilter.value
        };
      case CLEAN_COMPLETE:
        return {
          ...state,
          complete: "",
          isComplete: false,
          review: "",
          unpaid: false,
          accoutingFlag: false,
          supportFlag: false
        };
      case FILTERS_COMPLETE:
        return {
          ...state,
          [action.dataFilter.name]: action.dataFilter.value
        };
      case LOADING_STATUS_SEARCH_IN_HEADER:
        return {
          ...state,
          [action.statusSearch.nameStatus]: action.statusSearch.valueStatus
        };
      case TYPE_SEARCH:
        return {
          ...state,
          headerType: action.headerType,
          isLead: action.headerType === "lead",
          isBooked: action.headerType === "booked",
          isComplete: action.headerType === "complete"
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
