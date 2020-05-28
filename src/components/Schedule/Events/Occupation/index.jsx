/* eslint-disable no-nested-ternary */
import React from "react";
import { View, TouchableOpacity, Text } from "react-native";

import { FontAwesome5 } from "@expo/vector-icons";

import styles from "./styleNatives";

const Occupation = ({
  occupation,
  showMoverTimeAvailable,
  startOccupationCompare,
  stopOccupationCompare,
  hour,
  deleteItem,
  key
}) => (
  <View
    key={`${key}`}
    style={{
      width: "99%",
      height: "100%",
      // marginLeft: 1,
      // position: "absolute",
      // zIndex: 100,
      backgroundColor:
        !occupation.available && showMoverTimeAvailable
          ? "rgba(234, 67, 53, 0.5)"
          : !occupation.available
          ? "rgba(234, 67, 53, 0.35)"
          : "",

      // flexWrap: "nowrap",
      borderTopLeftRadius: startOccupationCompare === hour ? 10 : 0,
      borderTopRightRadius: startOccupationCompare === hour ? 10 : 0,
      borderBottomLeftRadius: stopOccupationCompare - 0.5 === hour ? 10 : 0,
      borderBottomRightRadius: stopOccupationCompare - 0.5 === hour ? 10 : 0
    }}
  >
    {showMoverTimeAvailable &&
    startOccupationCompare === hour &&
    !occupation.available ? (
      <TouchableOpacity
        onPress={() => deleteItem(occupation)}
        style={styles.headerRed}
      >
        <Text style={{ color: "#fff", fontSize: 16, marginTop: "25%" }}>
          <FontAwesome5 name="times" />
        </Text>
      </TouchableOpacity>
    ) : null}
  </View>
);

export default Occupation;
