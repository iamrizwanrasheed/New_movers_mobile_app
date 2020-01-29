// import React from "react";
import { createAppContainer } from "react-navigation";

import { createStackNavigator } from "react-navigation-stack";

/**
 * auth import
 */
import LoginCompanyContainer from "../containers/Auth/CompanyContainer";
import LoginContainer from "../containers/Auth/LoginContainer";

const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
    LoginCompany: { screen: LoginCompanyContainer }
  },
  {
    initialRouteName: "LoginCompany"
  }
);

const LoggedOutRouter = createStackNavigator(
  {
    LoginStack: { screen: LoginStack }
    // Home: { screen: HomeStack }
  },
  {
    headerMode: "none",
    initialRouteName: "LoginStack"
  }
);

export default createAppContainer(LoggedOutRouter);
