import React, { useState, useEffect, useRef } from "react";
import { View, Platform } from "react-native";
import Constants from "expo-constants";
import * as Notifications from "expo-notifications";
import { tokenSuccess } from "../actions/Auth/loginAction";
import { useDispatch, useSelector } from "react-redux";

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

  const sendTestNotification = async token => {
    console.log("useEffect token  ", token);
    const message = {
      to: token,
      sound: "default",
      title: "Original Title",
      body: "And here is the body!",
      data: { someData: "goes here" }
    };

    await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-encoding": "gzip, deflate",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(message)
    })
      .then(res => console.log("response==>", res))
      .catch(err => console.log("error==>", err));
  };

  useEffect(() => {
    console.log("useEffect work");
    sendTestNotification(expoPushToken);
  }, [expoPushToken]);

  useEffect(() => {
    registerForPushNotificationsAsync()
      .then(token => {
        dispatch(tokenSuccess("USER", token));

        setExpoPushToken(token);
      })
      .catch(e => {
        console.log(e);
      });

    // background
    notificationListener.current = Notifications.addNotificationReceivedListener(
      notification => {
        console.log("Background notification=>", notification);
      }
    );
    // foreground
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      response => {
        console.log("foreground response=>", response);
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
