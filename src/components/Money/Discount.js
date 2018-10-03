import React from "react";
import { View, Text } from "native-base";
import { getSymbol } from "../../utils/helperFunction";

export const Discount = props => {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: 10
      }}
    >
      <View style={{ flexDirection: "row" }}>
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>Discount</Text>
        <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
          {props.money.discount.amount}
          {getSymbol(props.money.discount.discount_type)} of Move Cost -{" "}
          {props.money.discount.notes} discount
        </Text>
      </View>
      <Text style={{ fontWeight: "bold", fontSize: 13 }}>
        -$
        {props.money.discount.discount}
      </Text>
    </View>
  );
};

export default Discount;
