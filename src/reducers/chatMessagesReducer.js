import { GET_CHATROOM_MESSAGES, SEND_CHATROOM_MESSAGES, RECEIVED_CHATROOM_MESSAGES } from "../constants/chat";

const initialState = []

export default function chatMessagesReducer(state = initialState, action) {
  switch (action.type) {
    case GET_CHATROOM_MESSAGES:
      return [
        ...action.data
      ];
    case SEND_CHATROOM_MESSAGES:
      return [
        action.data,
        ...state
      ];
    case RECEIVED_CHATROOM_MESSAGES:
      if(state.find(x => x._id == action.data._id)){
        return state;
      }else{
        return [
          action.data,
          ...state
        ];
      }
    default:
      return state;
  }
}
