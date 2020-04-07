/* eslint-disable no-unused-vars */
/* eslint-disable no-underscore-dangle */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { View, Button } from "native-base";
// import { Ionicons } from "@expo/vector-icons";

import DateTimePicker from "react-native-modal-datetime-picker";

import styles from "./stylesNative";
import { TextPicker } from "./styles";

function ButtonTimePicker({
  isEditable,
  value,
  is24Hour,
  title,
  type,
  handleActionButton
}) {
  const [state_isEditable, set_state_isEditable] = useState(isEditable);
  const [state_timePickerVisible, set_state_timePickerVisible] = useState(
    false
  );
  const [state_timePickerValue, set_state_timePickerValue] = useState(value);
  const [state_is24Hour, set_state_is24Hour] = useState(is24Hour);
  const [state_title, set_state_title] = useState(title);
  const [state_type, set_state_type] = useState(type);

  function _showDateTimePicker() {
    set_state_timePickerVisible(true);
  }

  function _hideDateTimePicker() {
    set_state_timePickerVisible(false);
  }

  function _handleDatePicked(typeParam, date) {
    handleActionButton(typeParam, date);
    _hideDateTimePicker();
  }

  useEffect(() => {
    set_state_isEditable(isEditable);
    set_state_timePickerValue(value);
    set_state_is24Hour(is24Hour);
    set_state_title(title);
    set_state_type(type);
  }, [value, isEditable, is24Hour, title, type]);

  const today = new Date();
  let date;
  if (state_timePickerValue) {
    date = `${today.getFullYear()}/${today.getMonth() +
      1}/${today.getDate()} ${state_timePickerValue}`;
  } else {
    date = new Date();
  }

  return (
    <View>
      <Button
        style={styles.buttonPicker}
        bordered
        onPress={state_isEditable ? _showDateTimePicker : null}
      >
        <TextPicker style={styles.textPicker}>
          {state_timePickerValue || state_title}
        </TextPicker>
      </Button>
      <DateTimePicker
        mode="time"
        is24Hour={state_is24Hour}
        date={
          state_type !== "break" || state_type !== "travel"
            ? new Date(date)
            : new Date("0")
        }
        isVisible={state_timePickerVisible}
        onConfirm={datePick => _handleDatePicked(state_type, datePick)}
        onCancel={_hideDateTimePicker}
        datePickerModeAndroid={
          state_type === "break" ||
          state_type === "travel" ||
          state_type === "min_total_time" ||
          state_type === "estimated_work_time"
            ? "spinner"
            : "default"
        }
        hideTitleContainerIOS
      />
    </View>
  );
}

export default ButtonTimePicker;
