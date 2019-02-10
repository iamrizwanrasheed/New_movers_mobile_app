import React from 'react';
import {
  createDrawerNavigator,
  createStackNavigator,
} from 'react-navigation';
import MovesContainer from '../containers/Moves/MovesContainer';
import PastMovesContainer from '../containers/Moves/PastMovesContainer';
import MoveDetailContainer from '../containers/Moves/MoveDetailContainer';
import ChatContainer from '../containers/Moves/ChatContainer';
import LoginContainer from '../containers/Auth/LoginContainer';
import SideBar from '../components/SideBar/SideBar';

const MovesStack = createStackNavigator(
  {
    Moves: { screen: MovesContainer },
    MoveDetail: { screen: MoveDetailContainer },
    Chat: { screen: ChatContainer },
  },
  {
    initialRouteName: 'Moves',
  },
);

const PastMovesStack = createStackNavigator(
  {
    PastMoves: { screen: PastMovesContainer },
    MoveDetail: { screen: MoveDetailContainer },
    Chat: { screen: ChatContainer },
  },
  {
    initialRouteName: 'PastMoves',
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
    PastMoves: { screen: PastMovesStack },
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
    PastMoves: { screen: LoggedInRouter },
  },
  {
    headerMode: 'none',
    initialRouteName: 'Login',
  },
);
