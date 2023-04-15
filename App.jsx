/* eslint-disable camelcase */
// import React, { useEffect, useState } from "react";
// import "react-native-gesture-handler";
import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { Provider } from "react-redux";
import * as Font from "expo-font";
// import { LogBox } from "react-native";
import * as SplashScreen from 'expo-splash-screen';
// import { Font } from "expo";
import { Ionicons } from "@expo/vector-icons";

import "./src/config/ReactotronConfig";

import store from "./src/store/store";
// import store from "./src/store/store.saga";
import AppNavigator from "./src/nav/AppNavigator";
import NotificationHandler from "./src/utils/notificationHandler";


// const Ionicons = require("native-base/Fonts/Ionicons.ttf");
const Roboto = require("native-base/Fonts/Roboto.ttf");
const Roboto_medium = require("native-base/Fonts/Roboto_medium.ttf");
const robotoRegular = require("./src/assets/fonts/Roboto-Regular.ttf");
const robotoBold = require("./src/assets/fonts/Roboto-Bold.ttf");
const openSansRegular = require("./src/assets/fonts/OpenSans-Regular.ttf");
const openSansSemiBold = require("./src/assets/fonts/OpenSans-SemiBold.ttf");

// LogBox.ignoreAllLogs(true);
console.error = error => error.apply;

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [is_ready, set_is_ready] = useState(false);
  useEffect(() => {
    async function prepare() {
      // Keep the splash screen visible while we fetch resources
      try {
        // Pre-load fonts, make any API calls you need to do here
        await Font.loadAsync({
          Roboto,
          Roboto_medium,
          "roboto-regular": robotoRegular,
          "roboto-bold": robotoBold,
          "OpenSans-regular": openSansRegular,
          "OpenSans-bold": openSansSemiBold,
          ...Ionicons.font
        });
      } catch (e) {
        console.warn(e);
      } finally {
        // Tell the application to render
        set_is_ready(true);
      }
    }
    console.log("Calling prepare()");
    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (is_ready) {
      // This tells the splash screen to hide immediately! If we call this after
      // `setAppIsReady`, then we may see a blank screen while the app is
      // loading its initial state and rendering its first pixels. So instead,
      // we hide the splash screen once we know the root view has already
      // performed layout.

      await SplashScreen.hideAsync();
    }
  }, [is_ready]);

  if (!is_ready) {
    return null;
    // <AppLoading />;
  }

  return (
    <Provider store={store}>
      <NotificationHandler />
      <AppNavigator />
      <View onLayout={onLayoutRootView}></View>
    </Provider>

  );
}