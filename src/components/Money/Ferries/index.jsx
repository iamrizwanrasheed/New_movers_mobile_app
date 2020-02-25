/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";

import { View, Text, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";

import styles from "./stylesNatives";

export default function Ferries({
  money,
  permissions,
  isComplete,
  onChangeTextHandler,
  updateFerryCostAmount,
  stateData,
  timeout,
  set_timeout
}) {
  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome5 name="ship" size={18} style={styles.icon} />
          <Text style={styles.title}>Ferries and Tolls</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.ferries.ferry_cost || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, width: "90%" }}>
          <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={`$${round(
                parseFloat(money.ferries.amount || 0),
                2
              )}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  event.nativeEvent.text,
                  "ferry_amount",
                  stateData,
                  updateFerryCostAmount
                )
              }
            />
          </Item>
        </View>
      </View>
    </View>
  );
}
