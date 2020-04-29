import React from "react";

import { createAppContainer } from "react-navigation";
import { createDrawerNavigator } from "react-navigation-drawer";
import SideBar from "../components/SideBar/SideBar";

const DriverRouter = createDrawerNavigator(
  {
    Home: { screen: AppNavigator },
    LoginStack: { screen: LoginStack }
  },
  {
    contentComponent: props => <SideBar {...props} />
  }
);

const LoggedOutRouter = createStackNavigator(
  {
    LoginStack: { screen: LoginStack },
    Home: { screen: AppNavigator }
  },
  {
    headerMode: "none",
    initialRouteName: "LoginStack"
  }
);

const RootLoggedOutRouter = createAppContainer(LoggedOutRouter);
const DriverRoute = createAppContainer(DriverRouter);

export { RootLoggedOutRouter, DriverRoute };
