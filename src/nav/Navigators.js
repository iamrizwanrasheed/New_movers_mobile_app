import React from 'react';
import {
  createDrawerNavigator,
  createStackNavigator,
} from 'react-navigation';
import MovesContainer from '../containers/Moves/MovesContainer';
import MoveDetailContainer from '../containers/Moves/MoveDetailContainer';
import LoginContainer from '../containers/Auth/LoginContainer';
import SideBar from '../components/SideBar/SideBar';

const MovesStack = createStackNavigator(
  {
    Moves: { screen: MovesContainer },
    MoveDetail: { screen: MoveDetailContainer },
  },
  {
    initialRouteName: 'Moves',
  },
);

export const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
  },
  {
    headerMode: 'none',
  },
);

export const LoggedInRouter = createDrawerNavigator(
  {
    Moves: { screen: MovesStack },
    Login: { screen: LoginStack },
  },
  {
    contentComponent: props => <SideBar {...props} />,
  },
);

export const LoggedOutRouter = createStackNavigator(
  {
    Login: { screen: LoginStack },
    Moves: { screen: LoggedInRouter },
  },
  {
    headerMode: 'none',
    initialRouteName: 'Login',
  },
);
