/* eslint-disable camelcase */
/* eslint-disable no-unneeded-ternary */
import React, { useState, useEffect } from "react";
// import { AsyncStorage } from "react-native";
import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import { useSelector } from "react-redux";

import ProfileContainer from "../containers/Profile";
import MovesContainer from "../containers/Moves/MovesContainer";
import PastMovesContainer from "../containers/Moves/PastMovesContainer";
import MoveDetailContainer from "../containers/Moves/MoveDetailContainer";
import StatementContainer from "../containers/Statement/StatementContainer";
// import ChatContainer from "../containers/Moves/ChatContainer";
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
  MovesDetailsHeaderTitle,
  HeaderLeftMoveDetails
} from "./HeaderNavigations/MoveDetails";

import { MovesHeaderTitle } from "./HeaderNavigations/Moves";

import { ProfileHeaderTitle } from "./HeaderNavigations/Profile";
import AdminProfileHeader from "./HeaderNavigations/Profile/AdminProfileHeader";

import AdminScheduleHeader from "./HeaderNavigations/Schedule/AdminScheduleHeader";
import ScheduleHeader from "./HeaderNavigations/Schedule";

import AdminStatementHeader from "./HeaderNavigations/Statement/AdminStatementHeader";
import StatementHeaderTitle from "./HeaderNavigations/Statement";

const Stack = createStackNavigator();
const Tab = createMaterialTopTabNavigator();
const TabBottom = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function MovesTop() {
  return (
    <Tab.Navigator
      screenOptions={{}}
      tabBarOptions={{
        activeTintColor: "#666666",
        inactiveTintColor: "#aaa",
        indicatorStyle: {
          backgroundColor: "#4285f4",
          borderBottomWidth: 2,
          borderBottomColor: "#4285f4"
        },
        labelStyle: {
          fontSize: 12,
          fontFamily: "OpenSans-bold",
          fontWeight: "bold"
        },
        style: {
          backgroundColor: "white",
          borderRadius: 4,
          shadowColor: "#666666",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.8,
          shadowRadius: 4,
          elevation: 6
        }
      }}
    >
      <Tab.Screen name="BOOKED MOVES" component={MovesContainer} />
      <Tab.Screen name="Past Moves" component={PastMovesContainer} />
    </Tab.Navigator>
  );
}

function TabNavigatorBottom() {
  return (
    <TabBottom.Navigator
      initialRouteName="Moves"
      activeColor="#4285f4"
      inactiveColor="#5f6368"
      barStyle={{
        backgroundColor: "#ffffff",
        height: 56,
        borderTopColor: "#ccc"
      }}
      screenOptions={{
        headerShown: false,
        headerTintColor: "#5f6368"
      }}
    >
      <TabBottom.Screen
        name="Statement"
        component={StatementContainer}
        options={{
          tabBarIcon: ({ color }) => {
            const iconName = `file-invoice-dollar`;
            return (
              <FontAwesome5
                name={iconName}
                size={20}
                color={color}
                style={{ top: 1 }}
              />
            );
          }
        }}
      />
      <TabBottom.Screen
        name="Moves"
        component={MovesTop}
        options={{
          tabBarIcon: ({ color }) => {
            const iconName = `truck`;
            return (
              <FontAwesome
                name={iconName}
                size={22}
                color={color}
                style={{ top: 1 }}
              />
            );
          }
        }}
      />
      <TabBottom.Screen
        name="Schedule"
        component={ScheduleContainer}
        options={{
          tabBarIcon: ({ color }) => {
            const iconName = `calendar`;
            return (
              <FontAwesome
                name={iconName}
                size={20}
                color={color}
                style={{ top: 1 }}
              />
            );
          }
        }}
      />
      <TabBottom.Screen
        name="Profile"
        component={ProfileContainer}
        options={{
          tabBarIcon: ({ color }) => {
            const iconName = `user`;
            return (
              <FontAwesome
                name={iconName}
                size={20}
                color={color}
                style={{ top: 1 }}
              />
            );
          }
        }}
      />
    </TabBottom.Navigator>
  );
}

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
function AppNavigator() {
  const [userState, setUserState] = useState({});
  const { user } = useSelector(state => state.user);

  // async function getUser() {
  // let userLocal = await AsyncStorage.getItem("user");
  // userLocal = JSON.parse(userLocal);

  // }

  useEffect(() => {
    setUserState(user);
  }, [user]);

  // console.log(userState);
  // console.log(user, "user");

  return (
    <Stack.Navigator
      screenOptions={({ navigation, route }) => ({
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
          borderBottomColor: "white"
        },
        headerLeftContainerStyle: {
          color: "#aaa"
        },
        headerLeft: () => {
          if (route?.name === "MoveDetail") {
            return <HeaderLeftMoveDetails navigation={navigation} />;
          }

          return;
        },
        headerTitle: () => {
          if (route?.state?.index === 0) {
            if (userState?.role?.role_level >= 85) {
              return <AdminStatementHeader navigation={navigation} />;
            }

            return <StatementHeaderTitle navigation={navigation} />;
          }

          if (route?.state?.index === 1) {
            return <MovesHeaderTitle navigation={navigation} />;
          }

          if (route?.state?.index === 2) {
            if (userState?.role?.role_level >= 85) {
              return <AdminScheduleHeader navigation={navigation} />;
            }
            return <ScheduleHeader navigation={navigation} />;
          }

          if (route?.state?.index === 3) {
            if (userState?.role?.role_level >= 85) {
              return <AdminProfileHeader navigation={navigation} />;
            }
            return <ProfileHeaderTitle navigation={navigation} />;
          }

          if (route?.name === "MoveDetail") {
            return (
              <MovesDetailsHeaderTitle navigation={navigation} route={route} />
            );
          }

          return <MovesHeaderTitle navigation={navigation} />;
        }
      })}
    >
      <Stack.Screen name="Home" component={TabNavigatorBottom} />
      <Stack.Screen name="MoveDetail" component={MoveDetailContainer} />
    </Stack.Navigator>
  );
}

function LoginStack() {
  return (
    <Stack.Navigator initialRouteName="LoginCompany">
      <Stack.Screen name="Login" component={LoginContainer} />
      <Stack.Screen
        name="LoginCompany"
        component={LoginCompanyContainer}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

function LoggedInRouter() {
  return (
    <Drawer.Navigator
      drawerContent={props => <SideBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="Home" component={AppNavigator} />
      <Drawer.Screen name="LoginStack" component={LoginStack} />
    </Drawer.Navigator>
  );
}

function LoggedOutRouter() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="LoginStack"
    >
      <Stack.Screen name="LoginStack" component={LoginStack} />
      <Stack.Screen name="Home" component={AppNavigator} />
    </Stack.Navigator>
  );
}

function RootLoggedOutRouter() {
  return (
    <NavigationContainer>
      <LoggedOutRouter />
    </NavigationContainer>
  );
}

function DriverRoute() {
  return (
    <NavigationContainer>
      <LoggedInRouter />
    </NavigationContainer>
  );
}

export { RootLoggedOutRouter, DriverRoute };
