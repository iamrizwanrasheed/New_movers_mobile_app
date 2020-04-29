import React from "react";
import { createDrawerNavigator } from "react-navigation-drawer";
import SideBar from "../../components/SideBar/SideBar";
import LoginStack from "../LoginRoute/navigators";
import AppNavigator from "./navigators";

const DriverRouter = createDrawerNavigator(
  {
    Home: { screen: AppNavigator },
    LoginStack: { screen: LoginStack }
  },
  {
    contentComponent: props => <SideBar {...props} />
  }
);

export default DriverRouter;
