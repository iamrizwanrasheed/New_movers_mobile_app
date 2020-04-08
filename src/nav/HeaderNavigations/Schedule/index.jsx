/* eslint-disable no-unused-vars */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React from "react";
import { useDispatch, useSelector } from "react-redux";

import { Dimensions } from "react-native";
import { View, Text, Button, Icon } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";

import {
  OpenMonthView,
  showAvailabilityMoverTime
} from "../../../actions/Schedule/openMonthViewAction";

function ScheduleHeaderTitle({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);

  const { openMonthView, showMoverTimeAvailable } = useSelector(
    state => state.openMonthView
  );
  const dispatch = useDispatch();

  return (
    <View
      style={{
        marginLeft: -16,
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row"
      }}
    >
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Button transparent onPress={() => navigation.openDrawer()}>
          <Icon name="md-menu" size={26} style={{ color: "gray" }} />
        </Button>
      </View>
      <View style={{ flex: 5, justifyContent: "center", alignItems: "center" }}>
        <Text
          style={{
            fontSize: 20,
            color: "gray",
            fontWeight: "bold"
          }}
        >
          Schedule
        </Text>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Button
          transparent
          onPress={() =>
            dispatch(showAvailabilityMoverTime(!showMoverTimeAvailable))
          }
        >
          <FontAwesome5
            name="user-clock"
            size={18}
            color={showMoverTimeAvailable ? "#4285f4" : "gray"}
          />
        </Button>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Button
          transparent
          onPress={() => dispatch(OpenMonthView(!openMonthView))}
        >
          <Icon name="md-calendar" style={{ color: "gray", fontSize: 25 }} />
        </Button>
      </View>
    </View>
  );
}

/** probably these lines are removed, need to test in ios to confirm  */

function ScheduleHeaderLeft({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button transparent onPress={() => navigation.openDrawer()}>
        <Icon name="md-menu" size={26} style={{ color: "gray" }} />
      </Button>
    </View>
  );
}

function ScheduleHeaderRight() {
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
