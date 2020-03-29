/* eslint-disable no-unused-vars */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Dimensions, Platform } from "react-native";
import { View, Body, Text, Button, Icon } from "native-base";

import { OpenMonthView } from "../../../actions/Schedule/openMonthViewAction";
import { Creators as scheduleAction } from "../../../store/ducks/schedule";

function ScheduleHeaderTitle({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);

  // const [margin_for_title, set_margin_for_title] = useState(
  //   parseInt(screenWidth) * 0.17
  // );

  // Dimensions.addEventListener("change", dimensions => {
  //   if (dimensions.window) {
  //     const { width, height } = dimensions.window;
  //     const screenWidthDimensions = Math.round(width);
  //     const screenHeightDimensions = Math.round(height);
  //     if (screenWidthDimensions > screenHeightDimensions) {
  //       set_margin_for_title(screenWidthDimensions * 0.25);
  //     } else {
  //       set_margin_for_title(screenWidthDimensions * 0.17);
  //     }
  //   }
  // });

  const { openMonthView } = useSelector(state => state.openMonthView);
  const dispatch = useDispatch();

  return (
    // <Body style={{ marginLeft: Platform.OS === "ios" ? 0 : margin_for_title }}>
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
            // marginLeft: 10
            // alignSelf: "flex-start"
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
          onPress={() => dispatch(OpenMonthView(!openMonthView))}
          // onPress={() => navigation.state.params.openMonthView()}
        >
          <Icon name="md-calendar" style={{ color: "gray", fontSize: 25 }} />
        </Button>
      </View>
    </View>
    // </Body>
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
        onPress={() => dispatch(scheduleAction.open_month_view(!openMonthView))}
        // onPress={() => navigation.state.params.openMonthView()}
      >
        <Icon name="md-calendar" style={{ color: "gray", fontSize: 25 }} />
      </Button>
    </View>
  );
}

export { ScheduleHeaderTitle, ScheduleHeaderLeft, ScheduleHeaderRight };
