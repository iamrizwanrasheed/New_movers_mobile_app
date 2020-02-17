import React, { Component } from "react";
import { Provider } from "react-redux";
import * as Expo from "expo";
import * as Font from "expo-font";
import "react-native-gesture-handler";

import store from "./src/store/store";
// import store from "./src/store/store.saga";
import AppNavigator from "./src/nav/AppNavigator";

// import "./src/config/ReactotronConfig";

export default class App extends Component {
  constructor() {
    super();
    this.state = {
      isReady: false
    };
  }

  async UNSAFE_componentWillMount() {
    await Font.loadAsync({
      Roboto: require("native-base/Fonts/Roboto.ttf"),
      Roboto_medium: require("native-base/Fonts/Roboto_medium.ttf"),
      Ionicons: require("native-base/Fonts/Ionicons.ttf")
    });
    this.setState({ isReady: true });
  }

  render() {
    if (!this.state.isReady) {
      return <Expo.AppLoading />;
    }

    return (
      <Provider store={store}>
        <AppNavigator />
      </Provider>
    );
  }
}
