/* eslint-disable radix */
/* eslint-disable camelcase */
import React from "react";

import Profile from "../../screens/Profile";
// import { Container } from './styles';

function ProfileContainer({ navigation }) {
  return <Profile navigation={navigation} />;
}

ProfileContainer.navigationOptions = () => ({
  headerShown: false
});

export default ProfileContainer;
