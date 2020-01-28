// import React from "react";
import { createAppContainer } from "react-navigation";
// import {
//   createBottomTabNavigator,
//   createMaterialTopTabNavigator
// } from "react-navigation-tabs";
import { createStackNavigator } from "react-navigation-stack";
// import { createDrawerNavigator } from "react-navigation-drawer";
// import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";

// import MovesContainer from "../containers/Moves/MovesContainer";
// import PastMovesContainer from "../containers/Moves/PastMovesContainer";
// import MoveDetailContainer from "../containers/Moves/MoveDetailContainer";
// import StatementContainer from "../containers/Statement/StatementContainer";
// import ChatContainer from "../containers/Moves/ChatContainer";
// // import LoginCompanyScreen from "../screens/Auth/LoginCompanyScreen";
// import ScheduleContainer from "../containers/Moves/ScheduleContainer";
// import SideBar from "../components/SideBar/SideBar";

/**
 * auth import
 */
import LoginCompanyContainer from "../containers/Auth/CompanyContainer";
import LoginContainer from "../containers/Auth/LoginContainer";

// const PastMovesStack = createStackNavigator(
//   {
//     PastMoves: { screen: PastMovesContainer },
//     MoveDetail: { screen: MoveDetailContainer }
//   },
//   {
//     initialRouteName: "PastMoves"
//   }
// );

// const UpcomingMovesStack = createStackNavigator(
//   {
//     UpcomingMoves: { screen: MovesContainer },
//     MoveDetail: { screen: MoveDetailContainer }
//   },
//   {
//     initialRouteName: "UpcomingMoves",
//     headerMode: "float"
//   }
// );

// const MovesStack = createMaterialTopTabNavigator(
//   {
//     UpcomingMovesStack: { screen: UpcomingMovesStack },
//     PastMovesStack: { screen: PastMovesStack }
//   },
//   {
//     tabBarOptions: {
//       labelStyle: {
//         fontSize: 12
//       },
//       style: {
//         backgroundColor: "#ff0000"
//       }
//     }
//   }
// );

// const ScheduleStack = createStackNavigator(
//   {
//     Schedule: { screen: ScheduleContainer },
//     MoveDetail: { screen: MoveDetailContainer }
//   },
//   {
//     initialRouteName: "Schedule"
//   }
// );

// const StatementStack = createStackNavigator(
//   {
//     Statement: { screen: StatementContainer },
//     MoveDetail: { screen: MoveDetailContainer },
//     Chat: { screen: ChatContainer }
//   },
//   {
//     initialRouteName: "Statement"
//   }
// );

// const HomeStack = createBottomTabNavigator(
//   {
//     Moves: {
//       screen: MovesStack, // UpcomingMovesStack,
//       navigationOptions: {
//         tabBarIcon: ({ focused, tintColor }) => {
//           const iconName = `truck`;
//           return (
//             <FontAwesome
//               name={iconName}
//               size={22}
//               color={tintColor}
//               style={{ top: 1 }}
//             />
//           );
//         }
//       }
//     },
//     Schedule: {
//       screen: ScheduleStack,
//       navigationOptions: {
//         tabBarIcon: ({ focused, tintColor }) => {
//           const iconName = `calendar`;
//           return (
//             <FontAwesome
//               name={iconName}
//               size={20}
//               color={tintColor}
//               style={{ top: 1 }}
//             />
//           );
//         }
//       }
//     },
//     Statement: {
//       screen: StatementStack,
//       navigationOptions: {
//         tabBarIcon: ({ focused, tintColor }) => {
//           const iconName = `file-invoice-dollar`;
//           return (
//             <FontAwesome5
//               name={iconName}
//               size={20}
//               color={tintColor}
//               style={{ top: 1 }}
//             />
//           );
//         }
//       }
//     }
//   },
//   {
//     tabBarOptions: {
//       activeTintColor: "#4285f4",
//       inActiveTintColor: "#5f6368",
//       labelStyle: {
//         fontSize: 12,
//         bottom: 7
//         // fontFamily: 'open-sans',
//         // fontWeight:
//       },
//       style: {
//         backgroundColor: "#ffffff",
//         height: 56,
//         borderTopColor: "#ccc"
//       }
//     }
//   }
// );

const LoginStack = createStackNavigator(
  {
    Login: { screen: LoginContainer },
    LoginCompany: { screen: LoginCompanyContainer }
  },
  {
    initialRouteName: "LoginCompany"
  }
);

const LoggedOutRouter = createStackNavigator(
  {
    LoginStack: { screen: LoginStack }
    // Home: { screen: HomeStack }
  },
  {
    headerMode: "none",
    initialRouteName: "LoginStack"
  }
);

// const RootLoggedInRouter = createAppContainer(LoggedInRouter);
// const RootLoggedOutRouter = createAppContainer(LoggedOutRouter);

export default createAppContainer(LoggedOutRouter);
