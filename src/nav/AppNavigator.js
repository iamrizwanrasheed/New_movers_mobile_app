import React from "react";
import { AsyncStorage } from "react-native";
import { LoggedInRouter, LoggedOutRouter } from "./Navigators";

export default class AppNavigator extends React.Component {
  constructor() {
    super();
    this.state = {
      token: ""
    };
  }

  async componentDidMount() {
    const token = await AsyncStorage.getItem("access_token");
    this.setState({ token: token });
  }

  render() {
    const { token } = this.state;
    // AsyncStorage.clear();
    if (token) {
      return <LoggedInRouter />;
    } else {
      return <LoggedOutRouter />;
    }
  }
}
