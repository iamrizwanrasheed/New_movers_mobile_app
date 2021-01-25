import { GET_NOTIFICATIONS, REMOVE_NOTIFICATION } from "../constants/notifications";

const initialState = []

export default function notificationsReducer(state = initialState, action) {
  switch (action.type) {
    case GET_NOTIFICATIONS:
      return [
        ...action.data
      ];
    case REMOVE_NOTIFICATION:
      return state.filter(item => item.id != action.data.id)
    default:
      return state;
  }
}
