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
    PastMoves: { screen: PastMovesContainer }
    // MoveDetail: { screen: MoveDetailContainer }
  },
  {
    initialRouteName: "PastMoves"
    // defaultNavigationOptions: ({ navigation }) => ({
    //   headerShown: navigation.state.params ? false : true
    // })
  }
);

let MovesStack = createMaterialTopTabNavigator(
  {
    Moves: { screen: UpcomingMovesStack },
    PastMoves: {
      screen: PastMovesStack
    }
  },
  {
    tabBarOptions: {
      indicatorStyle: {
        backgroundColor: '#4285f4'
      },
      activeTintColor: '#4285f4',
      inactiveTintColor: '#aaa',
      labelStyle: {
        fontSize: 12,
        //color: '#888',
        fontWeight: "bold"
      },
      style: {
        //backgroundColor: "#4285f4"
        backgroundColor: '#eee',
        borderBottomColor: '#ccc',
        borderBottomWidth: 1
      }
    }
    // defaultNavigationOptions: ({ navigation }) => ({
    //   headerShown: false
    // console.log("1");
    // return {
    //   headerShown: navigation.state.index === 1 ? false : true
    //   // console.log(navigation.state.routes[0].routes[0].index);
    //   // console.log(navigation.state.routes[0].routes[1].index);
    // };
    // })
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

const TabNavigator = createBottomTabNavigator(
  {
    Moves: {
      screen: MovesStack, // UpcomingMovesStack,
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
    // MoveDetail: { screen: MoveDetailContainer }
  },
  {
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
      headerShown:
        navigation.getParam("clientName") && navigation.getParam("moveTime")
          ? true
          : navigation.state.routes[0].routes[0].index === 1 ||
            navigation.state.routes[0].routes[1].index === 1
          ? false
          : true,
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
          return <MovesHeaderTitle navigation={navigation} />;
        }

        if (navigation.state.index === 1) {
          return <ScheduleHeaderTitle navigation={navigation} />;
        }

        if (navigation.state.index === 2) {
          return <StatementHeaderTitle navigation={navigation} />;
        }

        return <Text />;
      },
      headerLeft: () => {
        if (navigation.state.index === 0) {
          return <MovesHeaderLeft navigation={navigation} />;
        }

        if (navigation.state.index === 1) {
          return <ScheduleHeaderLeft navigation={navigation} />;
        }

        if (navigation.state.index === 2) {
          return <StatementHeaderLeft navigation={navigation} />;
        }

        return <Text />;
      },
      headerRight: () => {
        if (navigation.state.index === 0) {
          return <MovesHeaderRight navigation={navigation} />;
        }
        if (navigation.state.index === 1) {
          return <ScheduleHeaderRight navigation={navigation} />;
        }

        if (navigation.state.index === 2) {
          return <HeaderStatementHeaderRight navigation={navigation} />;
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
    Login: { screen: LoginStack }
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
