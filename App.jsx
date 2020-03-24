/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { Provider } from "react-redux";
import * as Expo from "expo";
import * as Font from "expo-font";
// import { Font } from "expo";
import { Ionicons } from "@expo/vector-icons";
import "react-native-gesture-handler";
// import "./src/config/ReactotronConfig";

import store from "./src/store/store";
// import store from "./src/store/store.saga";
import AppNavigator from "./src/nav/AppNavigator";

// const Ionicons = require("native-base/Fonts/Ionicons.ttf");
const Roboto = require("native-base/Fonts/Roboto.ttf");
const Roboto_medium = require("native-base/Fonts/Roboto_medium.ttf");

export default function App() {
  const [is_ready, set_is_ready] = useState(false);

  async function loadFont() {
    await Font.loadAsync({
      Roboto,
      Roboto_medium,
      ...Ionicons.font
    });
    set_is_ready(true);
  }

  useEffect(() => {
    loadFont();
  }, []);

  if (!is_ready) {
    return <Expo.AppLoading />;
  }

  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}

/* eslint-disable camelcase */
// import React, { Component } from "react";
// import { Provider } from "react-redux";
// import * as Expo from "expo";
// import * as Font from "expo-font";
// import "react-native-gesture-handler";
// // import "./src/config/ReactotronConfig";

// import store from "./src/store/store";
// // import store from "./src/store/store.saga";
// import AppNavigator from "./src/nav/AppNavigator";

// const Roboto = require("native-base/Fonts/Roboto.ttf");
// const Roboto_medium = require("native-base/Fonts/Roboto_medium.ttf");
// const Ionicons = require("native-base/Fonts/Ionicons.ttf");

// export default class App extends Component {
//   constructor() {
//     super();
//     this.state = {
//       isReady: false
//     };
//   }

//   async UNSAFE_componentWillMount() {
//     await Font.loadAsync({
//       Roboto,
//       Roboto_medium,
//       Ionicons
//     });
//     this.setState({ isReady: true });
//   }

//   render() {
//     if (!this.state.isReady) {
//       return <Expo.AppLoading />;
//     }

//     return (
//       <Provider store={store}>
//         <AppNavigator />
//       </Provider>
//     );
//   }
// }
