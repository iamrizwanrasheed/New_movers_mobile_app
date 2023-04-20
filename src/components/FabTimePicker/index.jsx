/* eslint-disable no-shadow */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { Fab, Text, View } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import DateTimePicker from "react-native-modal-datetime-picker";
import { Colors } from "../../constants/colors";

function FabTimePicker({
  type,
  handleActionButton,
  backgroundColor,
  icon,
  ActionName
}) {
  const [time_picker_visible, set_time_picker_visible] = useState(false);
  const [state_type, set_state_type] = useState();

  function showDateTimePicker() {
    set_time_picker_visible(true);
  }

  function hideDateTimePicker() {
    set_time_picker_visible(false);
  }

  function handleDatePicked(date) {
    hideDateTimePicker();
    handleActionButton(state_type, date);
  }

  useEffect(() => {
    set_state_type(type);
  }, [type]);

  return (
    <View>
      <Fab
        active={false}
        direction="up"
        containerStyle={{
          width: "100%",
          flexDirection: "row",
          justifyContent: "flex-end"
        }}
        style={{ backgroundColor: Colors.blue4, borderRadius: 4, minWidth: 128}}
        position="bottomRight"
        onPress={showDateTimePicker}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <FontAwesome5 color="white" name={icon || "spinner"} size={20} />
          <Text
            style={{
              marginLeft: 10,
              color: "white",
              fontSize: 15,
              fontWeight: "700",
              textTransform: "capitalize"
            }}
          >
            {ActionName}
          </Text>
        </View>
      </Fab>

      <DateTimePicker
        mode="time"
        date={new Date()}
        is24Hour={false}
        isVisible={time_picker_visible}
        onConfirm={handleDatePicked}
        onCancel={hideDateTimePicker}
      />
    </View>
  );
}

export default FabTimePicker;
