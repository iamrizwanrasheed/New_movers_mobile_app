/* eslint-disable react/no-array-index-key */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-indent */
import React from "react";
import { Dimensions, Modal, ScrollView, View } from "react-native";

import ProfileItem from "./profileItem";
import TypeProfileComponent from "./typeProfile";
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

function ModalSchedule({
  closeModalTruck,
  modalState,
  onClickProfile,
  onClickTypeProfile,
  profilesMovers,
  profilesStaff,
  profilesTruck,
  titleSelected,
  typesProfiles,
  typeProfileSelected
}) {
  const screenHeight = Math.round(Dimensions.get("window").height);

  return (
    <Modal animationType="fade" transparent visible={modalState}>
      <ContentModal>
        <BackgroundModal onPress={closeModalTruck}>
          <View />
        </BackgroundModal>

        <ChildModal
          style={{
            height:
              typeProfileSelected === ""
                ? "40%"
                : screenHeight <= 650
                ? "60%"
                : "51%"
          }}
        >
          <ModalTitle>{titleSelected}</ModalTitle>
          <ScrollView
            style={{
              maxHeight: typeProfileSelected === "" ? "65%" : "80%",
              width: "100%"
            }}
          >
            {typeProfileSelected === ""
              ? typesProfiles.map(typeProfile => (
                  <TypeProfileComponent
                    key={typeProfile.icon}
                    typeProfile={typeProfile}
                    onClickTypeProfile={onClickTypeProfile}
                  />
                ))
              : null}

            {typeProfileSelected === "Movers" &&
              profilesMovers &&
              profilesMovers.map((profileMover, index) => (
                <ProfileItem
                  key={`${profileMover.name}-${index}`}
                  profile={profileMover}
                  onClickProfile={onClickProfile}
                />
              ))}

            {typeProfileSelected === "Staff" &&
              profilesStaff &&
              profilesStaff.map((profileStaff, index) => (
                <ProfileItem
                  key={`${profileStaff.name}-${index}`}
                  profile={profileStaff}
                  onClickProfile={onClickProfile}
                />
              ))}

            {typeProfileSelected === "Trucks" &&
              profilesTruck &&
              profilesTruck.map((profileTruck, index) => (
                <ProfileItem
                  key={`${profileTruck.name}-${index}`}
                  profile={profileTruck}
                  onClickProfile={onClickProfile}
                />
              ))}
          </ScrollView>

          <ButtonCancel
            onPress={closeModalTruck}
            activeOpacity={0.1}
            underlayColor="#aaa"
          >
            <TextCancel>Cancel</TextCancel>
          </ButtonCancel>
        </ChildModal>
      </ContentModal>
    </Modal>
  );
}

export default ModalSchedule;
