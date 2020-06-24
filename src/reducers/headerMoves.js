import {
  LEAD_HEADER,
  IS_LEAD,
  BOOKED_HEADER,
  IS_BOOKED,
  COMPLETE_HEADER,
  IS_COMPLETE
} from "../constants/headersInput";

const initialState = {
  lead: "",
  isLead: false,
  booked: "",
  isBooked: false,
  complete: "",
  isComplete: false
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
      default:
        return state;
    }
  } else {
    return state;
  }
}
