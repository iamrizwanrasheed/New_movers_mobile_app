import React, { useEffect } from "react";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
// import { AsyncStorage } from "react-native";
import { useSelector, useDispatch } from "react-redux";

import {
  changeProfile,
  currentProfile,
  openModalProfileAction
} from "../../../../actions/Profile/profileAction";

import HeaderProfile from "./header";

const AdminProfileHeader = ({ navigation }) => {
  const { profileSelected } = useSelector(state => state.profile);

  const dispatch = useDispatch();

  async function getUserProfileHeader() {
    const profile = JSON.parse(await AsyncStorage.getItem("user"));
    const currentProfileDataLocal = {
      name: profile.name,
      image: profile.avatar
        ? `https://oomovers.bookamove.com/${profile.avatar.url}`
        : "",
      role: profile?.role?.name || ""
    };

    dispatch(currentProfile(currentProfileDataLocal));
    dispatch(changeProfile(currentProfileDataLocal));
  }

  useEffect(() => {
    getUserProfileHeader();
  }, []);

  function openModalUser() {
    dispatch(openModalProfileAction(true));
  }

  return (
    <HeaderProfile
      navigation={navigation}
      openModalUser={openModalUser}
      profileSelected={profileSelected}
    />
  );
};

export default AdminProfileHeader;
