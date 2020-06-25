import {
  CLEAN_LEADS,
  FILTERS_LEADS,
  IS_LEAD,
  LEAD_HEADER,
  CLEAN_BOOKED,
  FILTERS_BOOKED,
  IS_BOOKED,
  BOOKED_HEADER,
  CLEAN_COMPLETE,
  FILTERS_COMPLETE,
  IS_COMPLETE,
  COMPLETE_HEADER,
  LOADING_STATUS_SEARCH_IN_HEADER
} from "../constants/headersInput";

const initialState = {
  lead: "",
  loadingLead: false,
  isLead: false,
  estimator: "",
  quote: false,
  salesflag: false,
  //
  booked: "",
  isBooked: false,
  booker: "",
  crewmember: "",
  loadingBooked: false,
  unconfirmeby: "",
  truck: "",
  cancelledmoves: false,
  operationssflag: false,
  //
  complete: "",
  isComplete: false,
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
      case LEAD_HEADER:
        return {
          ...state,
          lead: action.header
        };
      case IS_LEAD:
        return {
          ...state,
          openLead: action.isOpen
        };
      case CLEAN_LEADS:
        return {
          ...state,
          lead: "",
          isLead: false,
          estimator: "",
          quote: "",
          salesflag: ""
        };
      case FILTERS_LEADS:
        return {
          ...state,
          [action.dataFilter.name]: action.dataFilter.value
        };
      case BOOKED_HEADER:
        return {
          ...state,
          booked: action.header
        };
      case IS_BOOKED:
        return {
          ...state,
          openBooked: action.isOpen
        };
      case CLEAN_BOOKED:
        return {
          ...state,
          booked: "",
          isBooked: false,
          booker: "",
          crewmember: "",
          unconfirmeby: "",
          truck: "",
          cancelledmoves: "",
          operationssflag: ""
        };
      case FILTERS_BOOKED:
        return {
          ...state,
          [action.dataFilter.name]: action.dataFilter.value
        };
      case COMPLETE_HEADER:
        return {
          ...state,
          complete: action.header
        };
      case IS_COMPLETE:
        return {
          ...state,
          openComplete: action.isOpen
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
      default:
        return state;
    }
  } else {
    return state;
  }
}
