/* eslint-disable no-unneeded-ternary */

import { createStackNavigator } from "react-navigation-stack";
/**
 * auth import
 */
import LoginCompanyContainer from "../../containers/Auth/CompanyContainer";
import LoginContainer from "../../containers/Auth/LoginContainer";
// import screenLoginStack from "./NavigatorsLoggetOut";

const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
    LoginCompany: { screen: LoginCompanyContainer }
  },
  {
    initialRouteName: "LoginCompany"
  }
);

export default LoginStack;
