/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { View, Text, Item, Input, Picker } from "native-base";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";

import styles from "./stylesNatives";

const Fuel = ({
  isComplete,
  permissions,
  money,
  onChangeTextHandler,
  updateFuelType,
  updateFuelAmount,
  updateFuelKilometers,
  stateData,
  timeout,
  set_timeout
}) => (
  <View>
    {/** Header - Packing supplies amount */}
    <View style={styles.sectionHeader}>
      <View style={styles.titleAndIcon}>
        <MaterialCommunityIcons name="fuel" size={18} style={styles.icon} />
        <Text style={styles.title}>Fuel</Text>
      </View>
      <Text style={styles.amount}>
        ${round(parseFloat(money.fuel.fuel_cost || 0), 2)}
      </Text>
    </View>
    {/* Gray line */}
    <View style={styles.grayLine} />
    {/** Type, Amount and kilometers */}
    <View style={styles.sectionContainer}>
      <View style={{ flex: 1, marginRight: 8 }}>
        <Text style={styles.label}>TYPE</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            mode="dropdown"
            selectedValue={
              money.fuel.fuel_type ? money.fuel.fuel_type : "Percent"
            }
            enabled={!isComplete && permissions.can_edit_my_moves}
            onValueChange={value =>
              onChangeTextHandler(
                timeout,
                set_timeout,
                value,
                "fuel_type",
                stateData,
                updateFuelType
              )
            }
            style={styles.input}
          >
            <Item label="Fixed" value="Fixed" />
            <Item label="$/Km" value="$/Km" />
            <Item label="% of Move Cost" value="% of Move Cost" />
          </Picker>
        </View>
      </View>

      <View style={{ flex: 1, marginRight: 8 }}>
        <Text style={styles.label}>AMOUNT</Text>
        <Item regular style={styles.input}>
          <Input
            placeholderTextColor="gray"
            defaultValue={
              (money.fuel.fuel_type === "% of Move Cost" ? "%" : "$") +
              round(parseFloat(money.fuel.amount || 0), 2)
            }
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(
                timeout,
                set_timeout,
                event.nativeEvent.text,
                "fuel_amount",
                stateData,
                updateFuelAmount
              )
            }
          />
        </Item>
      </View>

      <View style={{ flex: 1, width: "90%" }}>
        <Text style={styles.label}>KILOMETERS</Text>
        <Item regular style={styles.input}>
          <Input
            placeholderTextColor="gray"
            defaultValue={`${money.fuel.kilometers || 0} km`}
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(
                timeout,
                set_timeout,
                event.nativeEvent.text,
                "fuel_kilometers",
                stateData,
                updateFuelKilometers
              )
            }
          />
        </Item>
      </View>
    </View>
  </View>
);

export default Fuel;
