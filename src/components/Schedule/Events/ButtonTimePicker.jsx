/* eslint-disable no-unused-vars */
/* eslint-disable no-underscore-dangle */
/* eslint-disable camelcase */
import React from "react";
import { View } from "native-base";
// import { Ionicons } from "@expo/vector-icons";

import DateTimePicker from "react-native-modal-datetime-picker";

function ButtonTimePicker({
  title,
  getDatePicker,
  show_picker,
  value,
  cancel
}) {
  const today = new Date();
  let date;
  if (value) {
    date = new Date(
      `${today.getFullYear()}/${today.getMonth() +
        1}/${today.getDate()} ${value}`
    );
  } else {
    date = new Date();
  }

  return (
    <View>
      {show_picker ? (
        <DateTimePicker
          mode="time"
          is24Hour
          date={date}
          isVisible={show_picker}
          onConfirm={datePick => getDatePicker(title, datePick)}
          onCancel={cancel}
          datePickerModeAndroid="spinner"
          hideTitleContainerIOS
        />
      ) : null}
    </View>
  );
}

export default ButtonTimePicker;
