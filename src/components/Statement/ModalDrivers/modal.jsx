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

function ModalStatement({
  modalState,
  closeModalDriver,
  profiles,
  onClickProfile
}) {
  const screenHeight = Math.round(Dimensions.get("window").height);

  return (
    <Modal animationType="fade" transparent visible={modalState}>
      <ContentModal>
        <BackgroundModal onPress={closeModalDriver}>
          <View />
        </BackgroundModal>

        <ChildModal screenHeight={screenHeight}>
          <ModalTitle>Staff Member</ModalTitle>
          <ScrollView style={{ maxHeight: "80%", width: "100%" }}>
            {profiles &&
              profiles.map(profile => (
                <ProfileItem
                  key={profile.name}
                  profile={profile}
                  onClickProfile={onClickProfile}
                />
              ))}
          </ScrollView>

          <ButtonCancel onPress={closeModalDriver}>
            <TextCancel>Cancel</TextCancel>
          </ButtonCancel>
        </ChildModal>
      </ContentModal>
    </Modal>
  );
}

export default ModalStatement;
