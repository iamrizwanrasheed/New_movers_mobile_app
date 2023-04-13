/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useEffect, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import {
  ScrollView,
  RefreshControl,
  StatusBar
} from "react-native";
import { loginAction } from "../../actions/Auth/loginAction";

import Profile from "../../screens/Profile";
import Notifications from "../../screens/Notifications";

function NotificationContainer({ navigation }) {
  const { user } = useSelector(state => state);
  const [user_state, set_user_state] = useState({});
  const [refreshing, setRefreshing] = useState(false);

  const dispatch = useDispatch();

  /**
   * loads the localstorage user so that the data persists before a reload,
   * but the change is controlled by the state,
   * otherwise the useEffect will only load once,
   * and if it were entered with another session
   * it would not load the current data of that user
   */

  async function loadUser() {
    const userStorage = await AsyncStorage.getItem("user");
    set_user_state(JSON.parse(userStorage));
  }

  useEffect(() => {
    if (user !== null) {
      loadUser();
    }
  }, [user]);

  function wait(timeout) {
    return new Promise(resolve => {
      setTimeout(resolve, timeout);
    });
  }

  // const onRefresh = useCallback(async () => {
  //   setRefreshing(true);

  //   try {
  //     const email = await AsyncStorage.getItem("current_email");
  //     const password = await AsyncStorage.getItem("current_password");

  //     let company = await AsyncStorage.getItem("company");
  //     company = company.trim();

  //     const credentials = {
  //       email,
  //       password
  //     };

  //     dispatch(loginAction(credentials, company, navigation.navigate, true));

  //     await wait(2000);
  //     setRefreshing(false);
  //   } catch (err) {
  //     // console.log(err);
  //   }
  // }, [refreshing]);

  function refreshControl() {
    return (
      <RefreshControl
        refreshing={refreshing}
        onRefresh={() => setRefreshing(true)}
      />
    );
  }

  return (
    <ScrollView refreshControl={refreshControl()}>
      <StatusBar barStyle="default" />

      <Notifications
        refreshing={refreshing}
        setRefreshing={setRefreshing}
        navigation={navigation}
        user={user_state}
      />
    </ScrollView>
  );
}

NotificationContainer.navigationOptions = () => ({
  headerShown: false
});

export default NotificationContainer;
