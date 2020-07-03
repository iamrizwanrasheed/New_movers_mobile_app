import {
  CLEAN_LEADS,
  FILTERS_LEADS,
  ESTIMATORS_IDS,
  CLEAN_BOOKED,
  FILTERS_BOOKED,
  CLEAN_COMPLETE,
  FILTERS_COMPLETE,
  LOADING_STATUS_SEARCH_IN_HEADER,
  TYPE_SEARCH,
  SEARCH_INPUT
} from "../constants/headersInput";

const initialState = {
  headerType: "",
  headerInput: "",
  //
  isLead: false,
  estimator: "",
  quote: false,
  salesFlag: false,
  estimatorIds: [],
  //
  booker: "",
  crewmember: "",
  loadingBooked: false,
  unconfirmeby: "",
  truck: "",
  cancelledmoves: false,
  operationssflag: false,
  //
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
      case SEARCH_INPUT:
        return {
          ...state,
          headerInput: action.inputForSearch
        };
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
