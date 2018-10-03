import React from "react";
import { View, Text } from "native-base";
import { getSymbol } from "../../utils/helperFunction";

export const Insurance = props => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: 5
      }}
    >
      <View style={{ flexDirection: "row" }}>
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>Insurance</Text>
        <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
          {props.money.insurance.amount}
          {props.money.insurance.insurance_type} -{" "}
          {props.money.insurance.description}
        </Text>
      </View>
      <Text style={{ fontWeight: "bold", fontSize: 13 }}>
        ${props.money.insurance.insurance_cost}
      </Text>
    </View>
  );
};

export default Insurance;
