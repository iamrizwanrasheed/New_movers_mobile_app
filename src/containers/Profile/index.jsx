/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { AsyncStorage } from "react-native";
import { useSelector } from "react-redux";

import Profile from "../../screens/Profile";
// import { Container } from './styles';

function ProfileContainer({ navigation }) {
  const { user } = useSelector(state => state.user);
  const [user_state, set_user_state] = useState({});

  async function loadUser() {
    const userStorage = await AsyncStorage.getItem("user");
    set_user_state(JSON.parse(userStorage));
  }

  useEffect(() => {
    if (!user || user === null) {
      loadUser();
    }
  });
  return <Profile navigation={navigation} user={user_state} />;
}

ProfileContainer.navigationOptions = () => ({
  headerShown: false
});

export default ProfileContainer;
