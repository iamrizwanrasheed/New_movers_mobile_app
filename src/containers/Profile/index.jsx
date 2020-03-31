/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { AsyncStorage } from "react-native";
import Profile from "../../screens/Profile";

function ProfileContainer({ navigation }) {
  const { user } = useSelector(state => state);
  const [user_state, set_user_state] = useState({});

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

  return <Profile navigation={navigation} user={user_state} />;
}

ProfileContainer.navigationOptions = () => ({
  headerShown: false
});

export default ProfileContainer;
