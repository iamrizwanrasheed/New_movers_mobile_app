/* eslint-disable no-shadow */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { View, Fab } from "native-base";
import { FontAwesome } from "@expo/vector-icons";
import DateTimePicker from "react-native-modal-datetime-picker";

function FabTimePicker({ type, handleActionButton, backgroundColor, icon,ActionName }) {
  const [time_picker_visible, set_time_picker_visible] = useState(false);
  const [state_type, set_state_type] = useState();

  function showDateTimePicker() {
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
        {/* <FontAwesome name={icon} /> */}
        <View style={{flexDirection:'row',justifyContent:"center",alignItems:"center"}}>
        <FontAwesome color='white' size={15} name={icon || "spinner"} />
        <Text style={{marginLeft:10,color:'white',fontSize:15,fontWeight:'700', textTransform: "capitalize"}}>{ActionName}</Text></View>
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
