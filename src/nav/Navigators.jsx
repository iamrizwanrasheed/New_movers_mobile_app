/* eslint-disable no-unneeded-ternary */
import React from "react";
import { Text } from "native-base";

import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";

import { createAppContainer } from "react-navigation";
import { createStackNavigator } from "react-navigation-stack";
import { createDrawerNavigator } from "react-navigation-drawer";

import {
  createBottomTabNavigator,
  createMaterialTopTabNavigator
} from "react-navigation-tabs";

import { getFormattedDate } from "../utils/helperFunction";

import ProfileContainer from "../containers/Profile";
import MovesContainer from "../containers/Moves/MovesContainer";
import PastMovesContainer from "../containers/Moves/PastMovesContainer";
import MoveDetailContainer from "../containers/Moves/MoveDetailContainer";
import StatementContainer from "../containers/Statement/StatementContainer";
import ChatContainer from "../containers/Moves/ChatContainer";
// import LoginCompanyScreen from "../screens/Auth/LoginCompanyScreen";
import ScheduleContainer from "../containers/Moves/ScheduleContainer";
import SideBar from "../components/SideBar/SideBar";

/**
 * auth import
 */
import LoginCompanyContainer from "../containers/Auth/CompanyContainer";
import LoginContainer from "../containers/Auth/LoginContainer";
// import screenLoginStack from "./NavigatorsLoggetOut";

// import { ProfileHeaderTitle } from "./HeaderNavigations/Profile";
import ProfileNewHeader from "./HeaderNavigations/Profile/newHeader";

import { MovesHeaderTitle } from "./HeaderNavigations/Moves";

import { ScheduleHeaderTitle } from "./HeaderNavigations/Schedule";

import { StatementHeaderTitle } from "./HeaderNavigations/Statement";

const UpcomingMovesStack = createStackNavigator(
  {
    UpcomingMoves: { screen: MovesContainer }
  },
  {
    initialRouteName: "UpcomingMoves"
  }
);

const PastMovesStack = createStackNavigator(
  {
    PastMoves: {
      screen: PastMovesContainer
    }
  },
  {
    initialRouteName: "PastMoves"
  }
);

const MovesStack = createMaterialTopTabNavigator(
  {
    Moves: { screen: UpcomingMovesStack },
    "Past Moves": {
      screen: PastMovesStack
    }
  },
  {
    tabBarOptions: {
      indicatorStyle: {
        backgroundColor: "#4285f4"
      },
      activeTintColor: "#4285f4",
      inactiveTintColor: "#aaa",
      labelStyle: {
        fontSize: 12,
        fontWeight: "bold"
      },
      style: {
        backgroundColor: "#eee",
        borderBottomColor: "#ccc",
        borderBottomWidth: 1
      }
    }
  }
);

const ScheduleStack = createStackNavigator(
  {
    Schedule: { screen: ScheduleContainer }
  },
  {
    initialRouteName: "Schedule"
  }
);

const StatementStack = createStackNavigator(
  {
    Statement: { screen: StatementContainer },
    Chat: { screen: ChatContainer }
  },
  {
    initialRouteName: "Statement"
  }
);

const ProfileStack = createStackNavigator(
  {
    Profile: { screen: ProfileContainer }
  },
  {
    initialRouteName: "Profile"
  }
);

const TabNavigator = createBottomTabNavigator(
  {
    Statement: {
      screen: StatementStack,
      navigationOptions: {
        tabBarIcon: ({ tintColor }) => {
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
    },
    Moves: {
      screen: MovesStack, // UpcomingMovesStack,
      navigationOptions: {
        tabBarIcon: ({ tintColor }) => {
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
        tabBarIcon: ({ tintColor }) => {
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
    Profile: {
      screen: ProfileStack,
      navigationOptions: {
        tabBarIcon: ({ tintColor }) => {
          const iconName = `user`;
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
    }
  },
  {
    initialRouteName: "Moves",
    headerVisible: false,
    tabBarOptions: {
      activeTintColor: "#4285f4",
      inActiveTintColor: "#5f6368",
      labelStyle: {
        fontSize: 12,
        bottom: 7
      },
      style: {
        backgroundColor: "#ffffff",
        height: 56,
        borderTopColor: "#ccc"
      }
    }
  }
);

const AppNavigator = createStackNavigator(
  {
    Home: {
      screen: TabNavigator
    },
    MoveDetail: { screen: MoveDetailContainer }
  },
  {
    /**
     * the navigation routes for are controlled through
     *  navigation.state.index,
     *  by means of the index, and when more children have,
     *  it depends on the validations they enter the routes parameter,
     *  controlling through the index
     * navigation.state.index: [
     *  Moves,
     *  Schedule,
     *  Statement
     * ]
     * navigation.state.routes[0].index : [
     * UpcomingMoves,
     * PastMovesStack
     * ]
     */

    defaultNavigationOptions: ({ navigation }) => ({
      headerShown: true,
      headerLayoutPreset: "center",
      headerTitle: () => {
        if (
          navigation.getParam("clientName") &&
          navigation.getParam("moveTime")
        ) {
          return (
            <Text style={{ color: "#fff" }}>
              {`${navigation.getParam("clientName")} · ${getFormattedDate(
                navigation.getParam("moveTime")
              )} `}
            </Text>
          );
        }

        if (navigation.state.index === 0) {
          return <StatementHeaderTitle navigation={navigation} />;
        }

        if (navigation.state.index === 1) {
          return <MovesHeaderTitle navigation={navigation} />;
        }

        if (navigation.state.index === 2) {
          return <ScheduleHeaderTitle navigation={navigation} />;
        }

        if (navigation.state.index === 3) {
          return <ProfileNewHeader navigation={navigation} />;
        }

        return <Text />;
      }
    })
  }
);

const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
    LoginCompany: { screen: LoginCompanyContainer }
  },
  {
    initialRouteName: "LoginCompany"
  }
);

const LoggedInRouter = createDrawerNavigator(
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
const DriverRoute = createAppContainer(LoggedInRouter);

export { RootLoggedOutRouter, DriverRoute };
