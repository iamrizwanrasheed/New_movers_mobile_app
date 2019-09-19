import React from 'react';
import {
  createDrawerNavigator,
  createStackNavigator,
} from 'react-navigation';
import { createBottomTabNavigator, createMaterialTopTabNavigator } from 'react-navigation-tabs';
import MovesContainer from '../containers/Moves/MovesContainer';
import PastMovesContainer from '../containers/Moves/PastMovesContainer';
import MoveDetailContainer from '../containers/Moves/MoveDetailContainer';
// import ChatContainer from '../containers/Moves/ChatContainer';
import LoginCompanyScreen from '../screens/Auth/LoginCompanyScreen';
import LoginContainer from '../containers/Auth/LoginContainer';
import ScheduleContainer from '../containers/Moves/ScheduleContainer';
import SideBar from '../components/SideBar/SideBar';

const PastMovesStack = createStackNavigator(
  {
    PastMoves: { screen: PastMovesContainer },
    MoveDetail: { screen: MoveDetailContainer },
  },
  {
    initialRouteName: 'PastMoves',
  },
);

const UpcomingMovesStack = createStackNavigator(
  {
    UpcomingMoves: { screen: MovesContainer },
    MoveDetail: { screen: MoveDetailContainer },
  },
  {
    initialRouteName: 'UpcomingMoves',
  },
);

const MovesStack = createMaterialTopTabNavigator({
    UpcomingMovesStack: { screen: UpcomingMovesStack },
    PastMovesStack: { screen: PastMovesStack }
});

const ScheduleStack = createStackNavigator(
  {
    Schedule: { screen: ScheduleContainer },
    MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: 'Schedule',
  },
);


const HomeStack = createBottomTabNavigator({
  Moves: { screen: MovesStack },
  Schedule: { screen: ScheduleStack }
})


export const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
    LoginCompany: { screen: LoginCompanyScreen },
  },
  {
    initialRouteName: 'LoginCompany',
  },
);

export const LoggedInRouter = createDrawerNavigator(
  {
    HomeStack: { screen: HomeStack },
    // PastMoves: { screen: PastMovesStack },
    // Schedule: { screen: ScheduleStack },
    // Login: { screen: LoginStack },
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
    Schedule: { screen: LoggedInRouter }
  },
  {
    headerMode: 'none',
    initialRouteName: 'LoginStack',
  },
);
