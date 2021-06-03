/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { Provider } from "react-redux";
import * as Font from "expo-font";
import { LogBox } from "react-native";  
import AppLoading from 'expo-app-loading';
// import { Font } from "expo";
import { Ionicons } from "@expo/vector-icons";
import "react-native-gesture-handler";
import "./src/config/ReactotronConfig";
import AppLoading from "expo-app-loading";

import store from "./src/store/store";
// import store from "./src/store/store.saga";
import AppNavigator from "./src/nav/AppNavigator";
import NotificatoinHandler from "./src/utils/notificationHandler";

// const Ionicons = require("native-base/Fonts/Ionicons.ttf");
const Roboto = require("native-base/Fonts/Roboto.ttf");
const Roboto_medium = require("native-base/Fonts/Roboto_medium.ttf");
const robotoRegular = require("./src/assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("./src/assets/fonts/Roboto-Bold.ttf");
const openSansRegular = require("./src/assets/fonts/OpenSans-Regular.ttf");
const openSansSemiBold = require("./src/assets/fonts/OpenSans-SemiBold.ttf");

LogBox.ignoreAllLogs(true);
console.error = (error) => error.apply;

export default function App() {
  const [is_ready, set_is_ready] = useState(false);

  async function loadFont() {
    await Font.loadAsync({
      Roboto,
      Roboto_medium,
      "roboto-regular": robotoRegular,
      "roboto-bold": robotoBold,
      "OpenSans-regular": openSansRegular,
      "OpenSans-bold": openSansSemiBold,
      ...Ionicons.font
    });
    set_is_ready(true);
  }

  useEffect(() => {
    loadFont();
  }, []);

  if (!is_ready) {
    return <AppLoading />;
  }

  return (
    <Provider store={store}>
      <NotificatoinHandler />
      <AppNavigator />
    </Provider>
  );
}
