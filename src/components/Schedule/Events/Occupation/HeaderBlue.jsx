import React from "react";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import styles from "./styleNatives";

const HeaderBlue = () => (
  <View style={styles.headerBlue}>
    <Text style={{ color: "#fff", fontSize: 16, marginTop: "25%" }}>
      <FontAwesome5 name="check" />
    </Text>
  </View>
);

export default HeaderBlue;
