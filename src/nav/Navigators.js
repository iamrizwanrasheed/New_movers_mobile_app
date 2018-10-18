import React from "react";
import MovesContainer from "../containers/Moves/MovesContainer.js";
import MoveDetailContainer from "../containers/Moves/MoveDetailContainer.js";
import LoginContainer from "../containers/Auth/LoginContainer.js";
import SideBar from "../components/SideBar/SideBar.js";
import {
  createDrawerNavigator,
  createStackNavigator,
  createTabNavigator
} from "react-navigation";

const MovesStack = createStackNavigator(
  {
    Moves: { screen: MovesContainer },
    MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "Moves"
  }
);

export const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer }
  },
  {
    headerMode: "none"
  }
);

export const LoggedInRouter = createDrawerNavigator(
  {
    Moves: { screen: MovesStack },
    Login: { screen: LoginStack }
  },
  {
    contentComponent: props => <SideBar {...props} />
  }
);

export const LoggedOutRouter = createStackNavigator(
  {
    Login: { screen: LoginStack },
    Moves: { screen: LoggedInRouter }
  },
  {
    headerMode: "none",
    initialRouteName: "Login"
  }
);
