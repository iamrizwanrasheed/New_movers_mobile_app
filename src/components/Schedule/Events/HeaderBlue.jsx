import React from "react";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const HeaderBlue = () => (
  <View
    style={{
      width: "99%",
      height: "100%",
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
      backgroundColor: "#4285f4", // #4285f4
      justifyContent: "center",
      alignItems: "center",
      marginLeft: 1,
      zIndex: 1
    }}
  >
    <Text style={{ color: "#fff", fontSize: 16 }}>
      <FontAwesome5 name="check" />
    </Text>
  </View>
);

export default HeaderBlue;
