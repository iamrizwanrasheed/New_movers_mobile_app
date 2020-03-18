import { USER_LOAD } from "../constants/ActionType";

const initialState = {
  isFetching: false,
  errorLogin: false,
  user: null
};

export default function userReducer(state = initialState, action) {
  if (action.item === "USER") {
    switch (action.type) {
      case USER_LOAD:
        return {
          ...state,
          user: action.data
        };
      default:
        return state;
    }
  } else {
    return state;
  }
}
