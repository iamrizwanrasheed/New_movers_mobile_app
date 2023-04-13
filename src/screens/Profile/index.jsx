/* eslint-disable no-nested-ternary */

import React, { useEffect, useState } from "react";
import { CommonActions } from "@react-navigation/native";

import { AsyncStorage } from "@react-native-async-storage/async-storage";
import { StatusBar } from "react-native";
import { Root, Container, View, Text } from "native-base";

import { useDispatch, useSelector } from "react-redux";

import ContentListProfiles from "../../components/Profile/ContentListProfiles";
import ContentProfile from "../../components/Profile/ContentProfile";
import ModalProfile from "../../components/Profile/ModalProfile";

import {
  changeProfile,
  getProfilesAction,
  openModalProfileAction
} from "../../actions/Profile/profileAction";

// import { logoutUser } from "../../actions/Auth/loginAction";

import styles from "./stylesNatives";

function Profile({ navigation, user }) {
  const {
    currentProfileData,
    loadingProfile,
    profilesMovers,
    profileSelected,
    profilesStaff,
    profilesTruck,
    openModalProfile,
    typesProfiles
  } = useSelector(state => state.profile);

  const [modalState, setModalState] = useState(openModalProfile);
  const [stateLoading, setStateLoading] = useState(false);
  const [typeProfileSelected, setTypeProfileSelected] = useState("");
  const [titleSelected, setTitleSelected] = useState("Change Schedule");

  const dispatch = useDispatch();

  useEffect(() => {
    setModalState(openModalProfile);
  }, [openModalProfile]);

  useEffect(() => {
    dispatch(getProfilesAction());
  }, []);

  useEffect(() => {
    setStateLoading(loadingProfile);
  }, [loadingProfile]);

  function onClickTypeProfile(nameProfileSelected) {
    dispatch(openModalProfileAction(false));
    setModalState(false);
    setTypeProfileSelected(nameProfileSelected);
    setTitleSelected(`${nameProfileSelected} Type`);
  }

  function closeModalTypeUser() {
    dispatch(openModalProfileAction(false));
    setModalState(false);
    setTypeProfileSelected("");
  }

  function onClickProfile(profile) {
    setStateLoading(true);
    // dispatch(loadingProfileAction(true));
    setTimeout(() => {
      dispatch(changeProfile(profile));
      setStateLoading(false);
      setTypeProfileSelected("");
    }, 500);
  }

  function logout() {
    try {
      navigation.dispatch(
        CommonActions.reset({
          index: 1,
          routes: [
            {
              name: "LoginStack",
              params: { user: "LoginCompany" }
            }
          ]
        })
      );
      AsyncStorage.clear().then(() => {
        navigation.navigate("LoginStack", {
          screen: "LoginCompany"
        });
      });
    } catch (err) {
      // console.log(err);
    }
  }

  return (
    <Root>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />

      <Container padder>
        <ModalProfile
          closeModalTypeUser={closeModalTypeUser}
          modalState={modalState}
          onClickTypeProfile={onClickTypeProfile}
          titleSelected={titleSelected}
          typesProfiles={typesProfiles}
          typeProfileSelected={typeProfileSelected}
        />

        {stateLoading ? (
          <View style={styles.dataView}>
            <Text style={styles.dataText}>Loading...</Text>
          </View>
        ) : typeProfileSelected !== "" ? (
          <ContentListProfiles
            currentProfile={currentProfileData}
            onClickProfile={onClickProfile}
            profilesMovers={profilesMovers}
            profileSelected={profileSelected}
            profilesStaff={profilesStaff}
            profilesTruck={profilesTruck}
            typeProfileSelected={typeProfileSelected}
          />
        ) : (
          <ContentProfile logout={logout} user={user} />
        )}
      </Container>
    </Root>
  );
}

export default Profile;
