import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { OpenMonthView } from "../../../actions/Schedule/openMonthViewAction";

import { View, Body, Text, Button, Icon } from "native-base";

function ScheduleHeaderTitle({ navigation }) {
  return (
    <Body>
      <Text
        style={{
          fontSize: 20,
          color: "gray",
          fontWeight: "bold",
          marginLeft: 10,
          alignSelf: "flex-start"
        }}
      >
        Schedule
      </Text>
    </Body>
  );
}

function ScheduleHeaderLeft({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button transparent onPress={() => navigation.openDrawer()}>
        <Icon name="md-menu" size={26} style={{ color: "gray" }} />
      </Button>
    </View>
  );
}

function ScheduleHeaderRight({ navigation }) {
  const { openMonthView } = useSelector(state => state.openMonthView);
  const dispatch = useDispatch();
  return (
    <View>
      <Button
        transparent
        onPress={() => dispatch(OpenMonthView(!openMonthView))}
        // onPress={() => navigation.state.params.openMonthView()}
      >
        <Icon name="md-calendar" style={{ color: "gray", fontSize: 25 }} />
      </Button>
    </View>
  );
}

export { ScheduleHeaderTitle, ScheduleHeaderLeft, ScheduleHeaderRight };
