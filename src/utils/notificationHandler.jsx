import React, { useState, useEffect, useRef } from "react";
import { View, Platform } from "react-native";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { tokenSuccess } from "../actions/Auth/loginAction";
import { useDispatch } from "react-redux";
import { handleNotificationPress } from "../utils/navigation";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false
  })
});

async function registerForPushNotificationsAsync() {
  let token;
  if (Constants.isDevice) {
    const {
      status: existingStatus
    } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
  } else {
    alert("Must use physical device for Push Notifications");
    token = "Must use physical device for Push Notifications";
  }

  if (Platform.OS === "android") {
    Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C"
    });
  }

  return token;
}

export default function NotificationHandler() {
  const [expoPushToken, setExpoPushToken] = useState("");
  const notificationListener = useRef();
  const responseListener = useRef();
  const dispatch = useDispatch();

  useEffect(() => {
    console.log(expoPushToken);
    registerForPushNotificationsAsync()
      .then(token => {
        dispatch(tokenSuccess("USER", token));
        setExpoPushToken(token);
      })
      .catch(e => {
        console.log(e);
      });

    // foreground
    notificationListener.current = Notifications.addNotificationReceivedListener(
      notification => {
        console.log("Notification Recevied foreground =>", notification);
      }
    );

    // background
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      response => {
        console.log("Notification Recevied background =>");
        let { move_record_id } = response.notification.request.content.data;
        handleNotificationPress(move_record_id);
      }
    );

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current
      );
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  return <View />;
}
