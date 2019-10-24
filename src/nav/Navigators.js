import React from 'react';
import {
  createDrawerNavigator,
  createStackNavigator,
} from 'react-navigation';
import MovesContainer from '../containers/Moves/MovesContainer';
import PastMovesContainer from '../containers/Moves/PastMovesContainer';
import MoveDetailContainer from '../containers/Moves/MoveDetailContainer';
import StatementContainer from '../containers/Statement/StatementContainer';
import ChatContainer from '../containers/Moves/ChatContainer';
import LoginCompanyScreen from '../screens/Auth/LoginCompanyScreen';
import LoginContainer from '../containers/Auth/LoginContainer';
import ScheduleContainer from '../containers/Moves/ScheduleContainer';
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

const StatementStack = createStackNavigator(
    {
        Statement: { screen: StatementContainer },
        MoveDetail: { screen: MoveDetailContainer },
        Chat: { screen: ChatContainer },
    },
    {
        initialRouteName: 'Statement',
    },
);

export const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
    LoginCompany: { screen: LoginCompanyScreen },
  },
  {
    initialRouteName: 'LoginCompany',
  },
);
const ScheduleStack = createStackNavigator(
  {
    Schedule: { screen: ScheduleContainer },
    MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: 'Schedule',
  },
);

export const LoggedInRouter = createDrawerNavigator(
  {
    Moves: { screen: MovesStack },
    PastMoves: { screen: PastMovesStack },
    Statement: { screen: StatementStack },
    Login: { screen: LoginStack },
  },
  {
    contentComponent: props => <SideBar {...props} />,
  },
);

export const LoggedOutRouter = createStackNavigator(
  {
    LoginStack: { screen: LoginStack },
    Moves: { screen: LoggedInRouter },
    PastMoves: { screen: LoggedInRouter },
    Statement: { screen: LoggedInRouter },
  },
  {
    headerMode: 'none',
    initialRouteName: 'LoginStack',
  },
);