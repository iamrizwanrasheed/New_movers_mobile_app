/* eslint-disable radix */
/* eslint-disable camelcase */
import React from "react";
import { View, TouchableOpacity, Text, Modal } from "react-native";

import {
  ContentModal,
  ChildModal,
  ForCloseModal,
  ButtonCancel,
  TextCancel,
  ContentButtonsOptions,
  ButtonOk,
  TextOk,
  // TextAvailable,
  // ContentAvailables,
  TextPicker
} from "./styles";

import styles from "./stylesNative";

const ModalOptions = ({
  showModal,
  closeModal,
  screenHeight,
  // available_type,
  // set_available_type,
  allDayToday,
  startOccupation,
  showPickerHiddenModal,
  stopOccupation,
  saveAvailableTimeLocal
}) => (
  <Modal visible={showModal} animationType="fade" transparent>
    <ContentModal>
      <ForCloseModal onPress={closeModal}>
        <View />
      </ForCloseModal>
      <ChildModal screenHeight={parseInt(screenHeight)}>
        <View style={styles.containerModal}>
          <View
            style={{
              flex: 1,
              marginRight: 6,
              justifyContent: "center"
            }}
          >
            <Text style={{ fontSize: 25 }}>Set Availability</Text>
          </View>
        </View>

        <View style={styles.containerModal}>
          <View style={{ flex: 1, marginRight: 6 }}>
            <ButtonCancel
              onPress={allDayToday}
              activeOpacity={0.5}
              underlayColor="#f5f5f5"
              style={{ width: "100%" }}
            >
              <TextCancel>ALL DAY TODAY</TextCancel>
            </ButtonCancel>
          </View>
        </View>

        <View style={styles.containerModal}>
          <View style={{ flex: 1, marginRight: 6 }}>
            <Text style={styles.label}>FROM</Text>
            <View style={styles.contentInput}>
              <TouchableOpacity
                style={styles.buttonPicker}
                bordered
                onPress={() => showPickerHiddenModal("FROM")}
              >
                <TextPicker style={styles.textPicker}>
                  {startOccupation}
                </TextPicker>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{ flex: 1, marginRight: 6 }}>
            <Text style={styles.label}>TO</Text>
            <View style={styles.contentInput}>
              <TouchableOpacity
                style={styles.buttonPicker}
                bordered
                onPress={() => showPickerHiddenModal("TO")}
              >
                <TextPicker style={styles.textPicker}>
                  {stopOccupation}
                </TextPicker>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.containerModal}>
          <View
            style={{
              flex: 1,
              marginRight: 6
            }}
          >
            <ContentButtonsOptions>
              <ButtonCancel
                onPress={closeModal}
                activeOpacity={0.5}
                underlayColor="#f5f5f5"
              >
                <TextCancel>Delete</TextCancel>
              </ButtonCancel>

              <ButtonOk
                onPress={() =>
                  saveAvailableTimeLocal(startOccupation, stopOccupation)
                }
                activeOpacity={0.5}
                underlayColor="rgba(66,133,244,0.5)"
              >
                <TextOk>Save</TextOk>
              </ButtonOk>
            </ContentButtonsOptions>
          </View>
        </View>
      </ChildModal>
    </ContentModal>
  </Modal>
);

export default ModalOptions;
