import React from "react";
import { View, Text, Item, Input } from "native-base";

export const Packing = props => {
  return (
    <View style={{ flexDirection: "column" }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingTop: 10
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>Packing</Text>

        <Text style={{ fontWeight: "bold", fontSize: 13 }}>
          $
          {props.money.packing_supplies.total_packing
            ? props.money.packing_supplies.total_packing
            : 0}
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          padding: 5
        }}
      >
        <Item regular style={{ flex: 2 }}>
          <Input
            placeholder="Description"
            placeholderTextColor="gray"
            defaultValue={
              props.money.packing_supplies.packing_details
                ? props.money.packing_supplies.packing_details
                : ""
            }
            onChange={event => {
              props.onChangeTextHandler(
                event.nativeEvent.text,
                "packing_description"
              );
            }}
          />
        </Item>
        <Item regular style={{ flex: 1 }}>
          <Input
            placeholder="Amount"
            placeholderTextColor="gray"
            defaultValue={`$${
              props.money.packing_supplies.other
                ? props.money.packing_supplies.other
                : 0
            }`}
            onChange={event => {
              props.onChangeTextHandler(
                event.nativeEvent.text,
                "packing_amount"
              );
            }}
          />
        </Item>
      </View>
    </View>
  );
};

export default Packing;
