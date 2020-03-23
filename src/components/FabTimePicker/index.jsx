/* eslint-disable no-shadow */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { View, Fab } from "native-base";
import { FontAwesome } from "@expo/vector-icons";
// import DateTimePicker from "react-native-modal-datetime-picker";
import DatePicker from "../CustomDataPicker";

function FabTimePicker({ type, handleActionButton, backgroundColor, icon }) {
  const [time_picker_visible, set_time_picker_visible] = useState(false);
  const [state_type, set_state_type] = useState();

  function showDateTimePicker() {
    // type
    // this.setState({ timePickerVisible: true });
    set_time_picker_visible(true);
  }

  function hideDateTimePicker() {
    set_time_picker_visible(false);
  }

  function handleDatePicked(date) {
    handleActionButton(state_type, date);
    hideDateTimePicker();
  }

  useEffect(() => {
    set_state_type(type);
  }, [type]);

  // render() {
  //   const { type, timePickerVisible } = this.state;
  return (
    <View>
      <Fab
        active={false}
        direction="up"
        containerStyle={{}}
        style={{ backgroundColor }}
        position="bottomRight"
        onPress={showDateTimePicker}
      >
        <FontAwesome name={icon} />
      </Fab>

      <DatePicker
        returnDate={handleDatePicked}
        type={type}
        value=""
        is24Hour={false}
        // isVisible={time_picker_visible}
        openModal={time_picker_visible}
        closeModal={hideDateTimePicker}
      />
      {/* <DateTimePicker
        mode="time"
        date={new Date()}
        is24Hour={false}
        isVisible={time_picker_visible}
        onConfirm={handleDatePicked}
        onCancel={hideDateTimePicker}
      /> */}
    </View>
  );
}

export default FabTimePicker;
