/* eslint-disable radix */
/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { View, Text, Item, Input, Picker } from "native-base";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";
import { OutlinedTextField } from "rn-material-ui-textfield";
import DropdownField from "../../Dropdown";
import { Colors } from "../../../constants/colors";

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
}) => {
  const [state_fuel_amount, set_state_fuel_amount] = useState(
    money.fuel.fuel_type === "% of Move Cost"
      ? parseInt(money.fuel.amount) || 0
      : round(parseFloat(money.fuel.amount || 0), 2)
  );

  const [state_fuel_kilometers, set_state_fuel_kilometers] = useState(
    money.fuel.kilometers || 0
  );

  useEffect(() => {
    set_state_fuel_amount(
      money.fuel.fuel_type === "% of Move Cost"
        ? parseInt(money.fuel.amount) || 0
        : round(parseFloat(money.fuel.amount || 0), 2)
    );
  }, [money.fuel.amount, money.fuel.fuel_type]);

  useEffect(() => {
    set_state_fuel_kilometers(money.fuel.kilometers || 0);
  }, [money.fuel.kilometers]);

  function onChangeFuelAmount(value) {
    set_state_fuel_amount(value.substring(1));
  }

  function onBlurFuelAmount() {
    const value =
      money.fuel.fuel_type === "% of Move Cost"
        ? parseInt(state_fuel_amount) || 0
        : round(parseFloat(state_fuel_amount || 0), 2);

    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "fuel_amount",
      stateData,
      updateFuelAmount
    );

    set_state_fuel_amount(value);
  }

  function onChangeKilometers(value) {
    let kilometers = value.match(/\d/g);

    kilometers = kilometers === null ? "" : kilometers.join("");
    set_state_fuel_kilometers(kilometers);
  }

  function onBlurKilometers() {
    onChangeTextHandler(
      timeout,
      set_timeout,
      state_fuel_kilometers,
      "fuel_kilometers",
      stateData,
      updateFuelKilometers
    );
  }

  function onChangeFuelType(value) {
    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "fuel_type",
      stateData,
      updateFuelType
    );
  }

  return (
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
        <View style={{ flex: 1, marginRight: 8, paddingTop: 16 }}>
          {/* <Text style={styles.label}>TYPE</Text>
          <View style={styles.pickerWrapper}> */}
          <DropdownField
                label="TYPE"
                value={
                  money.fuel.fuel_type ? money.fuel.fuel_type : "Percent"
                }
                data={[
                  {
                    label:"Fixed", value:"Fixed"
                  },
                  {
                    label:"$/Km", value:"$/Km"
                  },
                  {
                    label:"% of Move Cost", value:"% of Move Cost"
                  }
                ]}
                disabled={!isComplete && permissions.can_edit_my_moves}
                action={text => onChangeFuelType(text)}
              />
            {/* <Picker
              mode="dropdown"
              selectedValue={
                money.fuel.fuel_type ? money.fuel.fuel_type : "Percent"
              }
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value => onChangeFuelType(value)}
              style={styles.input}
            >
              <Item label="Fixed" value="Fixed" />
              <Item label="$/Km" value="$/Km" />
              <Item label="% of Move Cost" value="% of Move Cost" />
            </Picker> */}
          {/* </View> */}
        </View>

        <View style={{ flex: 1, marginRight: 8, paddingTop: 16 }}>
          {/* <Text style={styles.label}>AMOUNT</Text> */}
          <OutlinedTextField
                  label="Amount"
                  keyboardType="number-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeFuelAmount(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  onBlur={() => onBlurFuelAmount()}
                  value={(money.fuel.fuel_type === "% of Move Cost" ? "%" : "$") +
                  state_fuel_amount}	
                />
          {/* <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={
                (money.fuel.fuel_type === "% of Move Cost" ? "%" : "$") +
                state_fuel_amount
              }
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeFuelAmount(event.nativeEvent.text)}
              onBlur={() => onBlurFuelAmount()}
              keyboardType="decimal-pad"
            />
          </Item> */}
        </View>

        <View style={{ flex: 1, width: "90%", paddingTop: 16 }}>
          {/* <Text style={styles.label}>KILOMETERS</Text> */}
          <OutlinedTextField
                  label="Kilometers"
                  keyboardType="number-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeKilometers(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  onBlur={() => onBlurKilometers()}
                  value={state_fuel_kilometers + " km"}	
                />
          {/* <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={`${state_fuel_kilometers} km`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeKilometers(event.nativeEvent.text)}
              onBlur={() => onBlurKilometers()}
              keyboardType="number-pad"
            />
          </Item> */}
        </View>
      </View>
    </View>
  );
};

export default Fuel;
