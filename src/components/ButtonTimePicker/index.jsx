/* eslint-disable no-unneeded-ternary */
/* eslint-disable operator-assignment */
/* eslint-disable no-plusplus */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useState } from "react";
import { View } from "react-native";

import DatePicker from "../CustomDataPicker";
import { TextPicker, ContentButtonPicker } from "./styles";

export default function ButtonTimePickerTest({
  isEditable,
  value,
  is24Hour,
  title,
  type,
  handleActionButton
}) {
  const [state_modal, set_state_modal] = useState(false);

  function openModal() {
    if (isEditable) {
      set_state_modal(true);
    }
  }

  function closeModal() {
    set_state_modal(false);
  }

  function getDate(date) {
    handleActionButton(type, date);
  }

  return (
    <View>
      <ContentButtonPicker
        activeOpacity={0.5}
        underlayColor="#c2c2c2"
        onPress={openModal}
      >
        <TextPicker style={{ fontSize: 16, marginLeft: 5 }}>
          {value || title}
        </TextPicker>
      </ContentButtonPicker>

      <DatePicker
        returnDate={getDate}
        value={value}
        type={type}
        is24Hour={is24Hour}
        openModal={state_modal}
        closeModal={closeModal}
      />
    </View>
  );
}
