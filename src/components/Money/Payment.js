import React from "react";
import { View, Text } from "native-base";

export const Payment = props => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: 5
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "baseline" }}>
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>Payment</Text>
        <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
          Deposit: ${props.money.desposit} - Due: ${props.balanceDue}
        </Text>
      </View>
    </View>
  );
};

export default Payment;
