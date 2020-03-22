import {
  COMPANY_FETCHING_DATA,
  COMPANY_FETCHING_DATA_SUCCESS,
  COMPANY_FETCHING_DATA_ERROR,
  COMPANY_FETCHING_DATA_FAILURE
} from "../constants/ActionType";

const initialState = {
  isFetching: false,
  errorCompany: false,
  urlCompany: ""
};

export default function companyReducer(state = initialState, action) {
  if (action.item === "COMPANY") {
    switch (action.type) {
      case COMPANY_FETCHING_DATA:
        return {
          ...state,
          isFetching: true
        };
      case COMPANY_FETCHING_DATA_SUCCESS:
        return {
          ...state,
          isFetching: false,
          urlCompany: action.data,
          errorCompany: false
        };

      case COMPANY_FETCHING_DATA_ERROR:
        return {
          ...state,
          errorCompany: action.error,
          isFetching: false
        };
      case COMPANY_FETCHING_DATA_FAILURE:
        return {
          ...state,
          errorCompany: action.reason,
          isFetching: false
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
