/* eslint-disable no-nested-ternary */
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
// import BottomTabBar from "react-navigation-selective-tab-bar";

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

import {
  ProfileHeaderTitle,
  ProfileHeaderLeft
} from "./HeaderNavigations/Profile";

import {
  MovesHeaderTitle,
  MovesHeaderLeft,
  MovesHeaderRight
} from "./HeaderNavigations/Moves";

import {
  ScheduleHeaderTitle,
  ScheduleHeaderLeft,
  ScheduleHeaderRight
} from "./HeaderNavigations/Schedule";

import {
  StatementHeaderTitle,
  StatementHeaderLeft,
  HeaderStatementHeaderRight
} from "./HeaderNavigations/Statement";

const UpcomingMovesStack = createStackNavigator(
  {
    UpcomingMoves: { screen: MovesContainer }
    // MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "UpcomingMoves"
    // headerMode: "screen"
  }
);

const PastMovesStack = createStackNavigator(
  {
    PastMoves: {
      screen: PastMovesContainer
    }
    // MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "PastMoves"
    // defaultNavigationOptions: ({ navigation }) => ({
    //   headerShown: navigation.state.params ? false : true
    // })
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
<<<<<<< HEAD
        // color: '#888',
        fontWeight: "bold"
      },
      style: {
        // backgroundColor: "#4285f4"
=======
        fontWeight: "bold"
      },
      style: {
>>>>>>> development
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
    // MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "Schedule"
  }
);

const StatementStack = createStackNavigator(
  {
    Statement: { screen: StatementContainer },
    // MoveDetail: { screen: MoveDetailContainer },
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

    // MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "Profile",
    headerVisible: false,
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

    // tabBarComponent: props => {
    //   return (
    //     <BottomTabBar
    //       {...props} // Required
    //       display={["Moves", "Schedule", "Statement"]} // Required
    //       background="black" // Optional
    //     />
    //   );
    // }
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
      // navigation.getParam("clientName") && navigation.getParam("moveTime")
      //   ? true
      //   : navigation.state.routes[0].routes[0].index === 1 ||
      //     navigation.state.routes[0].routes[1].index === 1
      //   ? false
      //   : true,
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
          return <ProfileHeaderTitle navigation={navigation} />;
        }

        return <Text />;
      },
      headerLeft: () => {
        if (navigation.state.index === 0) {
          return <StatementHeaderLeft navigation={navigation} />;
        }

        if (navigation.state.index === 1) {
          return <MovesHeaderLeft navigation={navigation} />;
        }

        if (navigation.state.index === 2) {
          return <ScheduleHeaderLeft navigation={navigation} />;
        }

        if (navigation.state.index === 3) {
          return <ProfileHeaderLeft navigation={navigation} />;
        }

        return <Text />;
      },
      headerRight: () => {
        if (navigation.state.index === 0) {
          return <HeaderStatementHeaderRight navigation={navigation} />;
        }

        if (navigation.state.index === 1) {
          return <MovesHeaderRight navigation={navigation} />;
        }
        if (navigation.state.index === 2) {
          return <ScheduleHeaderRight navigation={navigation} />;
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
const RootLoggedInRouter = createAppContainer(LoggedInRouter);

export { RootLoggedOutRouter, RootLoggedInRouter };
