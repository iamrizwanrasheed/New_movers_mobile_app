/* eslint-disable camelcase */
/* eslint-disable no-unneeded-ternary */
import React, { useEffect, useLayoutEffect, useState } from "react";
import { FontAwesome5, FontAwesome } from "@expo/vector-icons";

// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer, useFocusEffect } from "@react-navigation/native";
import { useSelector } from "react-redux";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme } from 'react-native-paper';



import LeadsContainer from "../containers/Moves/LeadsContainer";
import MoveDetailContainer from "../containers/Moves/MoveDetailContainer";
import CompleteContainer from "../containers/Moves/CompleteContainer";
import BookedContainer from "../containers/Moves/BookedContainer";
import ProfileContainer from "../containers/Profile";
import SearchMovesContainer from "../containers/Moves/MoveSearch";
import ScheduleContainer from "../containers/Moves/ScheduleContainer";
import SideBar from "../components/SideBar/SideBar";
import StatementContainer from "../containers/Statement/StatementContainer";
import NotificationContainer from "../containers/Notifications";
import { navigationRef } from "./RootNavigation";

/**
 * auth import
 */

import LoginCompanyContainer from "../containers/Auth/CompanyContainer";
import LoginContainer from "../containers/Auth/LoginContainer";
import ForgotPasswordContainer from "../containers/Auth/ForgotPasswordContainer";

import {
  HeaderLeftMoveDetails,
  MovesDetailsHeaderTitle
} from "./HeaderNavigations/MoveDetails";

import { ProfileHeaderTitle } from "./HeaderNavigations/Profile";
import AdminProfileHeader from "./HeaderNavigations/Profile/AdminProfileHeader";

import MovesHeaderTitle from "./HeaderNavigations/Moves";
import MovesSearchHeader from "./HeaderNavigations/MovesSearch";

import ScheduleHeader from "./HeaderNavigations/Schedule";
import AdminScheduleHeader from "./HeaderNavigations/Schedule/AdminScheduleHeader";

import StatementHeaderTitle from "./HeaderNavigations/Statement";
import AdminStatementHeader from "./HeaderNavigations/Statement/AdminStatementHeader";
import { NotificationsHeaderTitle } from "./HeaderNavigations/Notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Dimensions } from "react-native";
import CompanyMenu from "../screens/Auth/CompanyPage";
import {Colors} from '../constants/colors.js';

// import { MovesHeaderTitle } from "./HeaderNavigations/Moves";

// import { ProfileHeaderTitle } from "./HeaderNavigations/Profile";

//
// import ScheduleHeader from "./HeaderNavigations/Schedule";

//
// import StatementHeaderTitle from "./HeaderNavigations/Statement";

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();
const Tab = createMaterialTopTabNavigator();
const TabBottom = createMaterialBottomTabNavigator();

function MovesTop() {
  console.log("MovesTop");
  const { isLead, isBooked, isComplete } = useSelector(
    state => state.headerReducer
  );
  const totalWidth = Dimensions.get("screen").width;

  return (
    <Tab.Navigator
      lazy={true}
      initialRouteName="BOOKED"
      screenOptions={{}}
      tabBarOptions={{
        activeTintColor: Colors.white,
        inactiveTintColor: Colors.blue2,
        indicatorStyle: {
          backgroundColor: Colors.white,
          borderBottomWidth: 0,
          borderRadius: 100,
          width: totalWidth / 12,
          left: totalWidth / 8,
          height: 4,
          marginBottom: 8
        },
        labelStyle: {
          fontSize: 12,
          fontFamily: "OpenSans-bold",
          fontWeight: "bold"
        },
        style: {
          backgroundColor: Colors.blue5,
          borderRadius: 0,
          shadowColor: Colors.blue5,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.8,
          shadowRadius: 4,
          elevation: 6
        },
        pressColor: "#0f3f8c"
        

      }}
    >
      <Tab.Screen
        name="LEADS"
        component={isLead ? SearchMovesContainer : LeadsContainer}
      />
      <Tab.Screen
        name="BOOKED"
        component={isBooked ? SearchMovesContainer : BookedContainer}
      />
      <Tab.Screen
        name="COMPLETE"
        component={isComplete ? SearchMovesContainer : CompleteContainer}
      />
    </Tab.Navigator>
  );
}

function TabNavigatorBottom() {
  console.log("TabNavigatorBottom");
  const [user_state, set_user_state] = useState({});
  async function loadUser() {
    const userStorage = await AsyncStorage.getItem("user");
    const user = JSON.parse(userStorage);
    set_user_state(user);
  }
  useFocusEffect(
    React.useCallback(() => {
      loadUser();
      return () => {
        set_user_state({});
      };
    }, [])
  );

  useEffect(() => {
    loadUser();
  }, []);

  // Gets rid of light blue oval on active tab icon
  const theme = useTheme();
  theme.colors.secondaryContainer = "transparent"


  console.log("returning TNB");

  return (
    <TabBottom.Navigator
      initialRouteName="Moves"
      shifting={true}
      activeColor={Colors.blue1}
      inactiveColor={Colors.blue2}
      barStyle={{ backgroundColor: Colors.blue5}}
      screenOptions={{}}

    >
    {console.log("rendering")}
      <TabBottom.Screen

        name="Statement"
        component={StatementContainer}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="scale-balance" color={color} size={26} />
          )
        }}
      />
      <TabBottom.Screen
        name="Schedule"
        component={ScheduleContainer}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="calendar" color={color} size={26} />
          )
          
        }}
      />
      {console.log("rendering 2")}
      <TabBottom.Screen
        name="Moves"
        component={MovesTop}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="home" color={color} size={26} />
          )
        }}
      />
      {console.log("rendering 3")}
      <TabBottom.Screen
        name="Notifications"
        component={NotificationContainer}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="bell" color={color} size={26} />
          )
        }}
      />

      {user_state?.role?.name !== "Driver" &&
        user_state?.role?.name !== "Helper" && (
          <TabBottom.Screen
            name="Profile"
            component={ProfileContainer}
            options={{
              tabBarIcon: ({ color }) => (
                <MaterialCommunityIcons name="account" color={color} size={26} />
              )
            }}
          />
        )}
        {console.log("rendering 4")}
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
 * route?.state?.index : [
 * LEADS,
 * BOOKED,
 * COMPLETE
 * ]
 */
function AppNavigator() {
  console.log("AppNavigator");
  const { isLead, isBooked, isComplete } = useSelector(
    state => state.headerReducer
  );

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
      initialRouteName="StackHome"
      screenOptions={({ navigation, route }) => ({
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
          borderBottomColor: "white",
          backgroundColor: Colors.blue5
        },
        headerLeftContainerStyle: {
          color: "#aaa"
        },
        headerLeft: () => {
          // if (route?.name === "MoveDetail") {
          //   return <HeaderLeftMoveDetails navigation={navigation} />;
          // }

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
            if (isLead && route?.state?.routes[1]?.state?.index === 0) {
              return <MovesSearchHeader navigation={navigation} />;
            }
            if (isBooked && route?.state?.routes[1]?.state?.index === 1) {
              return <MovesSearchHeader navigation={navigation} />;
            }
            if (isComplete && route?.state?.routes[1]?.state?.index === 2) {
              return <MovesSearchHeader navigation={navigation} />;
            }

            return <MovesHeaderTitle navigation={navigation} route={route} />;
          }

          if (route?.state?.index === 2) {
            if (userState?.role?.role_level >= 85) {
              return <AdminScheduleHeader navigation={navigation} />;
            }
            return <ScheduleHeader navigation={navigation} />;
          }

          if (route?.state?.index === 3) {
            return <NotificationsHeaderTitle navigation={navigation} />;
          }

          if (route?.state?.index === 4) {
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

          if (isLead || isBooked || isComplete) {
            return <MovesSearchHeader navigation={navigation} />;
          }

          return <MovesHeaderTitle navigation={navigation} route={route} />;
        }
      })}
    >
      <Stack.Screen name="StackHome" component={TabNavigatorBottom} />
      <Stack.Screen name="MoveDetail" component={MoveDetailContainer} />
    </Stack.Navigator>
  );
}

function LoginStack() {
  console.log("LoginStack");
  return (
    <Stack.Navigator initialRouteName="LoginCompany">
      <Stack.Screen
        name="CompanyMenu"
        component={LoginCompanyContainer}
        options={{ headerShown: false }}
      />
      <Stack.Screen

        name="LoginCompany"
        component={CompanyMenu}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Login" component={LoginContainer} />
      <Stack.Screen
        name="Forgot Password"
        component={ForgotPasswordContainer}
      />
    </Stack.Navigator>
  );
}

function LoggedInRouter() {
  console.log("LoggInRouter");

  return (
    <Drawer.Navigator
      drawerContent={props => <SideBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="DrawerHome" component={AppNavigator} />
      <Drawer.Screen name="LoginStack" component={LoginStack} />
    </Drawer.Navigator>
  );
}

function LoggedOutRouter() {
  console.log("LoggedOutRouter");
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="LoginStack"
    >
      <Stack.Screen name="LoginStack" component={LoginStack} />
      <Stack.Screen name="StackHome" component={LoggedInRouter} />
    </Stack.Navigator>
  );
}

function RootLoggedOutRouter() {
  console.log("RootLoggedOutRouter");
  return (
    <NavigationContainer ref={navigationRef}>
      <LoggedOutRouter />
    </NavigationContainer>
  );
}

function DriverRoute() {
  console.log("DriverRoute");
  return (
    <NavigationContainer ref={navigationRef}>
      <LoggedInRouter />
    </NavigationContainer>
  );
}

export { RootLoggedOutRouter, DriverRoute };
