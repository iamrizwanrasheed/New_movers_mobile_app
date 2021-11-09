import { USER_LOAD, SET_EXPO_TOKEN } from "../constants/ActionType";

const initialState = {
  isFetching: false,
  errorLogin: false,
  user: null,
  token: null
};

export default function userReducer(state = initialState, action) {
  if (action.item === "USER") {
    switch (action.type) {
      case USER_LOAD:
        return {
          ...state,
          user: action.data
        };
      case SET_EXPO_TOKEN:
        return {
          ...state,
          token: action.data
        };

      default:
        return state;
    }
  } else {
    return state;
  }
}
