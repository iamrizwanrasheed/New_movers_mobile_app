import React from "react";
import { StyleSheet } from "react-native";
import { View, Text } from "native-base";

const HoursMove = ({ data }) => (
  <View style={styles.container}>
    <Text style={styles.label}>
      Travel:
      {data.travel}
      hr
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 15
  },
  label: {
    fontSize: 11,
    color: "gray"
  }
});

export default HoursMove;
