import React from "react";
import { View, Text } from "native-base";

export const Taxes = props => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: 5
      }}
    >
      <View style={{ flexDirection: "row" }}>
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>Taxes</Text>
        <Text style={{ fontSize: 13, color: "gray", marginLeft: 5 }}>
          GST/HST $24.64 + PST $8.82
        </Text>
      </View>
      <Text style={{ fontWeight: "bold", fontSize: 13 }}>$33.46</Text>
    </View>
  );
};

export default Taxes;
