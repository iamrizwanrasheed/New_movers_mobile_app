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
  booker: "",
  crewMember: "",
  loadingBooked: false,
  unconfirmeBy: "",
  truck: "",
  cancelledMoves: false,
  operationsFlag: false,
  //
  complete: "",
  flag: "",
  loadingComplete: false,
  review: "",
  unpaid: false,
  accoutingflag: false,
  supportflag: false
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
          quote: "",
          salesFlag: ""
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
          booker: "",
          crewMember: "",
          unconfirmeBy: "",
          truck: "",
          cancelledMoves: "",
          operationsFlag: ""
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
          flag: "",
          review: "",
          unpaid: "",
          accoutingflag: "",
          supportflag: ""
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
          headerType: action.headerType
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
