/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { Feather } from "@expo/vector-icons";
import { View, Text, Item, Input } from "native-base";
import { OutlinedTextField } from "rn-material-ui-textfield";
import { Colors } from "../../../constants/colors";
import { round } from "../../../utils/helperFunction";
import styles from "./stylesNatives";

const Packing = ({
  isComplete,
  money,
  onChangeTextHandler,
  permissions,
  set_timeout,
  stateData,
  timeout,
  updateCharges,
  updatePackingAmount
}) => {
  const [
    state_packing_supplies_other,
    set_state_packing_supplies_other
  ] = useState(round(parseFloat(money.packing_supplies.other || 0), 2));

  useEffect(() => {
    set_state_packing_supplies_other(
      round(parseFloat(money.packing_supplies.other || 0), 2)
    );
  }, [money.packing_supplies.other]);

  function onChangePacking(value) {
    const cleanValue = value.substring(1);
    set_state_packing_supplies_other(cleanValue);
  }

  function onBlurPacking() {
    const value = round(parseFloat(state_packing_supplies_other || 0), 2);

    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "packing_amount",
      stateData,
      updatePackingAmount
    );

    set_state_packing_supplies_other(value);
  }

  return (
    <View>
      {/** Header - Packing supplies amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <Feather name="package" size={18} style={styles.icon} />
          <Text style={styles.title}>Shipping Supplies</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.packing_supplies.total_packing || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Description and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 2, marginRight: 8 }}>
          {/* <Text style={styles.label}>DESCRIPTION</Text>
          <Item regular style={styles.input}> */}
          <OutlinedTextField
                  label="Description"
                  onSubmitEditing={this.onSubmit}
                  keyboardType="default"
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeTextHandler(
                    timeout,
                    set_timeout,
                    text,
                    "packing_description",
                    stateData,
                    updateCharges
                  )}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={money.packing_supplies.packing_details}	
                  
                />
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={money.packing_supplies.packing_details}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  event.nativeEvent.text,
                  "packing_description",
                  stateData,
                  updateCharges
                )
              }
            />
          </Item> */}
        </View>

        <View style={{ flex: 1 }}>
          {/* <Text style={styles.label}>AMOUNT</Text> */}
          <OutlinedTextField
                  label="Amount"
                  onSubmitEditing={this.onSubmit}
                  keyboardType="number-pad"
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangePacking(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={"$"+ state_packing_supplies_other}	
                  onBlur={() => onBlurPacking()}
                />
          {/* <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={`$${state_packing_supplies_other}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangePacking(event.nativeEvent.text)}
              onBlur={() => onBlurPacking()}
              keyboardType="decimal-pad"
            />
          </Item> */}
        </View>
      </View>
    </View>
  );
};

export default Packing;
