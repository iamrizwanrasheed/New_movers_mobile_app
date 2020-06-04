/* eslint-disable react/no-array-index-key */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-indent */
import React from "react";
import { Modal, View, ScrollView } from "react-native";

import TypeProfileComponent from "./typeProfile";
import {
  ContentModal,
  ChildModal,
  BackgroundModal,
  ModalTitle,
  ButtonCancel,
  TextCancel
} from "./styles";

function ModalProfile({
  closeModalTypeUser,
  modalState,
  onClickTypeProfile,
  titleSelected,
  typesProfiles,
  typeProfileSelected
}) {
  return (
    <Modal animationType="fade" transparent visible={modalState}>
      <ContentModal>
        <BackgroundModal onPress={closeModalTypeUser}>
          <View />
        </BackgroundModal>

        <ChildModal
          style={{
            height: "40%"
          }}
        >
          <ModalTitle>{titleSelected}</ModalTitle>
          <ScrollView style={{ maxHeight: "80%", width: "100%" }}>
            {typeProfileSelected === ""
              ? typesProfiles.map(typeProfile => (
                  <TypeProfileComponent
                    key={typeProfile.icon}
                    typeProfile={typeProfile}
                    onClickTypeProfile={onClickTypeProfile}
                  />
                ))
              : null}
          </ScrollView>

          <ButtonCancel
            activeOpacity={0.1}
            onPress={closeModalTypeUser}
            underlayColor="#aaa"
          >
            <TextCancel>Cancel</TextCancel>
          </ButtonCancel>
        </ChildModal>
      </ContentModal>
    </Modal>
  );
}

export default ModalProfile;
