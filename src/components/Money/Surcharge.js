import React from "react";
import { View, Text, Item, Input, CheckBox } from "native-base";

export const Surcharge = props => {
  return (
    <View style={{ flexDirection: "column" }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingTop: 5
        }}
      >
        <Text style={{ fontWeight: "bold", fontSize: 13 }}>Surcharge</Text>

        <Text style={{ fontWeight: "bold", fontSize: 13 }}>
          ${props.money.surcharge.surcharge}
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          padding: 5
        }}
      >
        <View
          style={{
            flex: 2,
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 15
          }}
        >
          <CheckBox checked={props.money.surcharge.gst} />
          <Text style={{ marginLeft: 20 }}>GST</Text>
          <CheckBox checked={props.money.surcharge.pst} />
          <Text style={{ marginLeft: 20 }}>PST</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Item regular>
            <Input
              placeholder="Amount"
              placeholderTextColor="gray"
              defaultValue={`$${props.money.surcharge.surcharge}`}
              onChange={event => {
                props.onChangeTextHandler(
                  event.nativeEvent.text,
                  "surcharge_amount"
                );
              }}
            />
          </Item>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          padding: 5
        }}
      >
        <Item regular style={{ flex: 1 }}>
          <Input
            placeholder="Description"
            placeholderTextColor="gray"
            defaultValue={props.money.surcharge.description}
            onChange={event => {
              props.onChangeTextHandler(
                event.nativeEvent.text,
                "surcharge_description"
              );
            }}
          />
        </Item>
      </View>
    </View>
  );
};

export default Surcharge;
