import React from "react";
import { Modal, View, ScrollView, Dimensions } from "react-native";

import ProfileItem from "./profileItem";
import {
  ContentModal,
  ChildModal,
  BackgroundModal,
  ModalTitle,
  // ContentButton,
  // ButtonCancel,
  // TextCancel,
  ButtonCancel,
  TextCancel
} from "./styles";

// import { Container } from './styles';

function ModalProfile({
  closeModalUser,
  currentProfile,
  modalState,
  onClickProfile,
  profiles,
  profileSelected
}) {
  const screenHeight = Math.round(Dimensions.get("window").height);

  return (
    <Modal animationType="fade" transparent visible={modalState}>
      <ContentModal>
        <BackgroundModal onPress={closeModalUser}>
          <View />
        </BackgroundModal>

        <ChildModal screenHeight={screenHeight}>
          <ModalTitle>Staff Member</ModalTitle>
          <ScrollView style={{ maxHeight: "80%", width: "100%" }}>
            {currentProfile.name !== profileSelected.name ? (
              <ProfileItem
                key={currentProfile.name}
                profile={currentProfile}
                onClickProfile={onClickProfile}
              />
            ) : null}

            {profiles &&
              profiles.map(profile => (
                <ProfileItem
                  key={profile.name}
                  profile={profile}
                  onClickProfile={onClickProfile}
                />
              ))}
          </ScrollView>

          <ButtonCancel onPress={closeModalUser}>
            <TextCancel>Cancel</TextCancel>
          </ButtonCancel>
        </ChildModal>
      </ContentModal>
    </Modal>
  );
}

export default ModalProfile;
