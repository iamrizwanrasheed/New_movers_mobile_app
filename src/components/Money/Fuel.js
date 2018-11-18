import React from "react";
import { View, Text, Item, Input } from "native-base";

export const Fuel = props => {
  return (
    <View style={{ flexDirection: "column" }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingTop: 5
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "baseline" }}>
          <Text style={{ fontWeight: "bold", fontSize: 13 }}>Fuel</Text>
          <Text style={{ fontSize: 11, color: "gray", marginLeft: 5 }}>
            {props.money.fuel.fuel_type}
          </Text>
        </View>
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>
          ${props.money.fuel.fuel_cost}
        </Text>
      </View>
      <View style={{ flexDirection: "row" }}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <Text>${props.money.fuel.amount}</Text>
        </View>
        <Item regular style={{ flex: 1 }}>
          <Input
            placeholder="kilometers"
            placeholderTextColor="gray"
            defaultValue={`${props.money.fuel.kilometers} km`}
            onChange={event => {
              props.onChangeTextHandler(
                event.nativeEvent.text,
                "fuel_kilometers"
              );
            }}
          />
        </Item>
      </View>
    </View>
  );
};

export default Fuel;
