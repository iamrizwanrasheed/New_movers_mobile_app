/* eslint-disable no-unused-vars */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React from "react";
import { useDispatch, useSelector } from "react-redux";

import { Dimensions } from "react-native";
import { View, Text, Button, Icon } from "native-base";

import {
  openMonthViewAction,
  showAvailabilityMoverTime
} from "../../../actions/Schedule/scheduleActions";

import IconToggle from "./ButtonAvailable";
import { useNavigation } from "@react-navigation/native";

function ScheduleHeader() {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const navigation = useNavigation();

  const { openMonthView, showMoverTimeAvailable } = useSelector(
    state => state.schedule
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
        <IconToggle
          name="user-clock"
          size={18}
          color={showMoverTimeAvailable ? "#4285f4" : "gray"}
          onPress={() =>
            dispatch(showAvailabilityMoverTime(!showMoverTimeAvailable))
          }
        />
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <IconToggle
          name="md-calendar"
          size={18}
          color="gray"
          onPress={() => dispatch(openMonthViewAction(!openMonthView))}
        />
      </View>
    </View>
  );
}

export default ScheduleHeader;
