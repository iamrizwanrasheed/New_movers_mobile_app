// import { AsyncStorage } from "react-native";
import { AsyncStorage } from "@react-native-async-storage/async-storage";

import {
  getChatroomMessages,
  createChatroomMessages
} from "../../api";

import {
  GET_CHATROOM_MESSAGES,
  SEND_CHATROOM_MESSAGES,
  RECEIVED_CHATROOM_MESSAGES
} from "../../constants/chat";

import { fetchChatroomMessages, sendChatroomMessages, receivedChatroomMessages } from './commonHeaderAndMoves';

export const getChatroomMessagesAction = chatroomId => async dispatch => {
  const token = await AsyncStorage.getItem("access_token");
  const response = await getChatroomMessages(token, chatroomId);
  dispatch(fetchChatroomMessages(response.data, GET_CHATROOM_MESSAGES));
};

export const sendChatroomMessageAction = (data) => async dispatch => {
  try {
    const token = await AsyncStorage.getItem("access_token");
    const response = await createChatroomMessages(token, data);
    if (response.data.status === "ok") {
      dispatch(sendChatroomMessages(response.data.data, SEND_CHATROOM_MESSAGES))
    }
  } catch (err) {
    console.log(err)
  }
};

export const  receivedChatroomMessageAction = (data) => async dispatch => {
  dispatch(receivedChatroomMessages(data, RECEIVED_CHATROOM_MESSAGES))
}
