import React from "react";
import { createAppContainer } from "react-navigation";
import {
  createBottomTabNavigator,
  createMaterialTopTabNavigator
} from "react-navigation-tabs";
import { createStackNavigator } from "react-navigation-stack";
import { createDrawerNavigator } from "react-navigation-drawer";

import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import MovesContainer from "../containers/Moves/MovesContainer";
import PastMovesContainer from "../containers/Moves/PastMovesContainer";
import MoveDetailContainer from "../containers/Moves/MoveDetailContainer";
import StatementContainer from "../containers/Statement/StatementContainer";
import ChatContainer from "../containers/Moves/ChatContainer";
import LoginCompanyScreen from "../screens/Auth/LoginCompanyScreen";
import LoginContainer from "../containers/Auth/LoginContainer";
import ScheduleContainer from "../containers/Moves/ScheduleContainer";
import SideBar from "../components/SideBar/SideBar";

// const PastMovesStack = createStackNavigator(
//   {
//     PastMoves: { screen: PastMovesContainer },
//     MoveDetail: { screen: MoveDetailContainer },
//   },
//   {
//     initialRouteName: 'PastMoves',
//   },
// );
/** TODO: stack navigator => tabsNavigator */
const UpcomingMovesStack = createMaterialTopTabNavigator(
  {
    UpcomingMoves: { screen: MovesContainer },
    MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "UpcomingMoves"
  }
);

// const MovesStack = createMaterialTopTabNavigator({
//     UpcomingMovesStack: { screen: UpcomingMovesStack },
//     PastMovesStack: { screen: PastMovesStack }
// });

const ScheduleStack = createStackNavigator(
  {
    Schedule: { screen: ScheduleContainer },
    MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "Schedule"
  }
);

const StatementStack = createStackNavigator(
  {
    Statement: { screen: StatementContainer },
    MoveDetail: { screen: MoveDetailContainer },
    Chat: { screen: ChatContainer }
  },
  {
    initialRouteName: "Statement"
  }
);

const HomeStack = createBottomTabNavigator(
  {
    Moves: {
      screen: UpcomingMovesStack,
      navigationOptions: {
        tabBarIcon: ({ focused, tintColor }) => {
          const iconName = `truck`;
          return (
            <FontAwesome
              name={iconName}
              size={22}
              color={tintColor}
              style={{ top: 1 }}
            />
          );
        }
      }
    },
    Schedule: {
      screen: ScheduleStack,
      navigationOptions: {
        tabBarIcon: ({ focused, tintColor }) => {
          const iconName = `calendar`;
          return (
            <FontAwesome
              name={iconName}
              size={20}
              color={tintColor}
              style={{ top: 1 }}
            />
          );
        }
      }
    },
    Statement: {
      screen: StatementStack,
      navigationOptions: {
        tabBarIcon: ({ focused, tintColor }) => {
          const iconName = `file-invoice-dollar`;
          return (
            <FontAwesome5
              name={iconName}
              size={20}
              color={tintColor}
              style={{ top: 1 }}
            />
          );
        }
      }
    }
  },
  {
    tabBarOptions: {
      activeTintColor: "#4285f4",
      inActiveTintColor: "#5f6368",
      labelStyle: {
        fontSize: 12,
        bottom: 7
        // fontFamily: 'open-sans',
        // fontWeight:
      },
      style: {
        backgroundColor: "#ffffff",
        height: 56,
        borderTopColor: "#ccc"
      }
    }
  }
);

export const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
    LoginCompany: { screen: LoginCompanyScreen }
  },
  {
    initialRouteName: "LoginCompany"
  }
);

export const LoggedInRouter = createDrawerNavigator(
  {
    Home: { screen: HomeStack },
    Login: { screen: LoginStack }
  },
  {
    contentComponent: props => <SideBar {...props} />
  }
);

export const LoggedOutRouter = createStackNavigator(
  {
    LoginStack: { screen: LoginStack },
    Home: { screen: HomeStack }
  },
  {
    headerMode: "none",
    initialRouteName: "LoginStack"
  }
);

const RootLoggedInRouter = createAppContainer(LoggedInRouter);
const RootLoggedOutRouter = createAppContainer(LoggedOutRouter);

export { RootLoggedInRouter, RootLoggedOutRouter };
