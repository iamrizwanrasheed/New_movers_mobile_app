import React from "react";
import { View, Text, Item, Input, CheckBox } from "native-base";

export const OtherCost = props => {
  return (
    <View style={{ flexDirection: "column" }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingTop: 5
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>Other Cost</Text>

        <Text style={{ fontWeight: "bold", fontSize: 13 }}>
          ${props.money.other_cost.other_cost}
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
            defaultValue={props.money.other_cost.description}
            onChange={event => {
              props.onChangeTextHandler(
                event.nativeEvent.text,
                "other_cost_description"
              );
            }}
          />
        </Item>
        <Item regular style={{ flex: 1 }}>
          <Input
            placeholder="Amount"
            placeholderTextColor="gray"
            defaultValue={`$${props.money.other_cost.other_cost}`}
            onChange={event => {
              props.onChangeTextHandler(
                event.nativeEvent.text,
                "other_cost_amount"
              );
            }}
          />
        </Item>
      </View>
    </View>
  );
};

export default OtherCost;
