/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
// import { AsyncStorage } from "react-native";

import { RootLoggedOutRouter, DriverRoute } from "./Navigators";
// import { RootLoggedOutRouter, DriverRoute } from "./NavForSagaTest";

export default function AppNavigator() {
  const [token, set_token] = useState("");

  async function getToken() {
    const access_token = await AsyncStorage.getItem("access_token");
    set_token(access_token);
  }

  useEffect(() => {
    getToken();
  }, []);

  if (token) {
    return <DriverRoute />;
  }

  return <RootLoggedOutRouter />;
}
