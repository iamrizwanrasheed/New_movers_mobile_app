/* eslint-disable no-nested-ternary */
/* eslint-disable camelcase */
import React from "react";
import { View, TouchableOpacity, Text } from "react-native";

import { FontAwesome5 } from "@expo/vector-icons";
import HeaderBlue from "./HeaderBlue";

const Occupation = ({
  occupation,
  showMoverTimeAvailable,
  start_occupation_compare,
  stop_occupation_compare,
  showModalDate,
  columns,
  sectionIndex,
  hour,
  indexTime,
  updateItem,
  ocupationIndex
}) => (
  <View
    key={`${Math.random()}`}
    style={{
      width: "99%",
      height: "100%",
      marginLeft: 1,
      zIndex: 10,
      backgroundColor: occupation.available
        ? showMoverTimeAvailable
          ? "rgba(66, 133, 244, 0.12)"
          : "rgba(66, 133, 244, 0.5)"
        : showMoverTimeAvailable
        ? "rgba(231, 76, 60, 0.5)"
        : "rgba(231, 76, 60, 0.2)",

      flexWrap: "nowrap",
      borderTopLeftRadius: start_occupation_compare === hour ? 10 : 0,
      borderTopRightRadius: start_occupation_compare === hour ? 10 : 0,
      borderBottomLeftRadius: stop_occupation_compare - 0.5 === hour ? 10 : 0,
      borderBottomRightRadius: stop_occupation_compare - 0.5 === hour ? 10 : 0
    }}
  >
    {showMoverTimeAvailable &&
    start_occupation_compare === hour &&
    !occupation.available ? (
      <TouchableOpacity
        onPress={() => updateItem(ocupationIndex)}
        style={{
          width: "99%",
          height: "100%",
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          backgroundColor: "#DC143C", // #DC143C
          // justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Text style={{ color: "#fff", fontSize: 16, marginTop: "25%" }}>
          <FontAwesome5 name="times" />
        </Text>
      </TouchableOpacity>
    ) : showMoverTimeAvailable && indexTime === 0 ? ( // true
      <TouchableOpacity
        key={`${Math.random()}`}
        onPress={() => showModalDate(columns[sectionIndex], hour)}
      >
        <HeaderBlue />
      </TouchableOpacity>
    ) : null}
  </View>
);

export default Occupation;
