/* eslint-disable radix */
/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { View, Text, Item, Input, Picker } from "native-base";
import DropdownField from "../../Dropdown";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";
import { OutlinedTextField } from "rn-material-ui-textfield";
import styles from "./stylesNatives";
import { Colors } from "../../../constants/colors";

const StairCharge = ({
  isComplete,
  money,
  onChangeTextHandler,
  permissions,
  stateData,
  set_timeout,
  timeout,
  updateStairChargeAmount,
  updateStairChargeStairs,
  updateStairChargeType
}) => {
  const [state_stair_charge_amount, set_state_stair_charge_amount] = useState(
    round(parseFloat(money.stair_charge.amount || 0), 2)
  );

  const [state_stair_charge_stairs, set_state_stair_charge_stairs] = useState(
    money.stair_charge.stairs
  );

  useEffect(() => {
    set_state_stair_charge_amount(
      round(parseFloat(money.stair_charge.amount || 0), 2)
    );
  }, [money.stair_charge.amount]);

  useEffect(() => {
    set_state_stair_charge_stairs(money.stair_charge.stairs);
  }, [money.stair_charge.stairs]);

  function onChangeStairChargeAmount(value) {
    const newValue = value.indexOf("$") === -1 ? value : value.substring(1);
    set_state_stair_charge_amount(newValue.trim());
  }

  function onBlurStairChargeAmount() {
    const value = round(parseFloat(state_stair_charge_amount || 0), 2);

    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "stair_charge_amount",
      stateData,
      updateStairChargeAmount
    );

    set_state_stair_charge_amount(value);
  }

  function onChangeStairChangeStairs(value) {
    set_state_stair_charge_stairs(value);
  }

  function onBlurStairChangeStairs() {
    onChangeTextHandler(
      timeout,
      set_timeout,
      state_stair_charge_stairs,
      "stair_charge_stairs",
      stateData,
      updateStairChargeStairs
    );
  }

  function onChangeTypeStair(value) {
    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "stair_charge_type",
      stateData,
      updateStairChargeType
    );
  }

  return (
    <View>
      {/** Header - Packing supplies amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <MaterialCommunityIcons name="tag" size={18} style={styles.icon} />
          <Text style={styles.title}>Stair Charge</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.stair_charge.stair_charge_cost || 0), 2)}
        </Text>
      </View>
      {/* Gray line */}
      <View style={styles.grayLine} />
      {/** Type, Amount and kilometers */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginRight: 8, paddingTop: 16 }}>
          {/* <Text style={styles.label}>TYPE</Text> */}
          {/* <View style={[styles.pickerWrapper, {height: 60}]}> */}
          <DropdownField
                label="TYPE"
                value={
                  money.stair_charge.type_stair
                    ? money.stair_charge.type_stair
                    : "Per Stair"
                }
                data={[
                  {
                    label:"Per Stair", 
                    value:"Per Stair"
                  },
                  {
                    label:"Per Flight", 
                    value:"Per Flight"
                  }
                ]}
                disable={!isComplete && permissions.can_edit_my_moves}
                action={text => onChangeTypeStair(text)}
              />
            {/* <Picker
              mode="dropdown"
              selectedValue={
                money.stair_charge.type_stair
                  ? money.stair_charge.type_stair
                  : "Per Stair"
              }
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value => onChangeTypeStair(value)}
              style={styles.input}
            >
              <Item label="Per Stair" value="Per Stair" />
              <Item label="Per Flight" value="Per Flight" />
            </Picker> */}
          {/* </View> */}
        </View>

        <View style={{ flex: 1, marginRight: 8, paddingTop: 16 }}>
          {/* <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}> */}
          <OutlinedTextField
                  label="Amount"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeStairChargeAmount(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={"$" +state_stair_charge_amount}
                  onBlu={() => onBlurStairChargeAmount()}	
                />
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={`$ ${state_stair_charge_amount}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event =>
                onChangeStairChargeAmount(event.nativeEvent.text)
              }
              onBlur={() => onBlurStairChargeAmount()}
              keyboardType="decimal-pad"
            /> */}
          {/* </Item> */}
        </View>

        <View style={{ flex: 1, width: "90%", paddingTop: 16 }}>
          {/* <Text style={styles.label}>STAIRS</Text> */}
          {/* <Item regular style={styles.input}> */}
          <OutlinedTextField
                  label="Stairs"
                  keyboardType="number-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeStairChangeStairs(text)}
                  value={`${state_stair_charge_stairs}`}
                  onBlu={() => onBlurStairChangeStairs()}	
                />
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={`${state_stair_charge_stairs}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event =>
                onChangeStairChangeStairs(event.nativeEvent.text)
              }
              onBlur={() => onBlurStairChangeStairs()}
              keyboardType="number-pad"
            /> */}
          {/* </Item> */}
        </View>
      </View>
    </View>
  );
};

export default StairCharge;
