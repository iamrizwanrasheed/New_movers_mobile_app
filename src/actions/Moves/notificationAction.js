// import { AsyncStorage } from "react-native";
import { AsyncStorage } from "@react-native-async-storage/async-storage";

import { getNotifications, deleteNotification } from "../../api";

import {
  GET_NOTIFICATIONS,
  REMOVE_NOTIFICATION
} from "../../constants/notifications";

import { fetchNotifications, removeNotification } from "./commonHeaderAndMoves";

export const getNotificationsAction = () => async dispatch => {
  const token = await AsyncStorage.getItem("access_token");
  const response = await getNotifications(token);
  console.log("calling", response);
  dispatch(fetchNotifications(response.data, GET_NOTIFICATIONS));
};

export const removeNotificationAction = id => async dispatch => {
  const token = await AsyncStorage.getItem("access_token");
  const response = await deleteNotification(token, id);
  if (response.status == "ok")
    dispatch(removeNotification({ id: id }, REMOVE_NOTIFICATION));
};
