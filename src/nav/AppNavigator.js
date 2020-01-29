import React from "react";
import { AsyncStorage } from "react-native";

// import "../config/ReactotronConfig";
import RootLoggedOutRouter from "./NavigatorsLoggetOut"; // RootLoggedInRouter
import RootLoggedInRouter from "./NavigatorsHome";

// import { RootLoggedOutRouter, RootLoggedInRouter } from "./Navigators";

export default class AppNavigator extends React.Component {
  constructor() {
    super();
    this.state = {
      token: ""
    };
  }

  async componentDidMount() {
    const token = await AsyncStorage.getItem("access_token");
    this.setState({ token });
  }

  render() {
    const { token } = this.state;
    // AsyncStorage.clear();
    if (token) {
      return <RootLoggedInRouter />;
    }

    return <RootLoggedOutRouter />;
  }
}
