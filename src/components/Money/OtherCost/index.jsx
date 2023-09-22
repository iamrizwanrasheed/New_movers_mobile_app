/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { View, Text, Item, Input } from "native-base";

import { round } from "../../../utils/helperFunction";
import styles from "./stylesNatives";
import { OutlinedTextField } from "rn-material-ui-textfield";
import { Colors } from "../../../constants/colors";

const OtherCost = ({
  isComplete,
  money,
  onChangeTextHandler,
  permissions,
  timeout,
  set_timeout,
  stateData,
  updateCharges,
  updateOtherCostAmount
}) => {
  const [state_description, set_state_description] = useState(
    money.other_cost.description || ""
  );
  const [state_other_cost_amount, set_state_other_cost_amount] = useState(
    round(parseFloat(money.other_cost.other_cost || 0), 2)
  );

  useEffect(() => {
    set_state_other_cost_amount(
      round(parseFloat(money.other_cost.other_cost || 0), 2)
    );
  }, [money.other_cost.other_cost]);

  useEffect(() => {
    set_state_description(money.other_cost.description || "");
  }, [money.other_cost.description]);

  function onChangeOtherCostAmount(value) {
    const cleanValue = value.substring(1);
    set_state_other_cost_amount(cleanValue);
  }

  function onBlurOtherCostAmount() {
    const value = round(parseFloat(state_other_cost_amount || 0), 2);
    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "other_cost_amount",
      stateData,
      updateOtherCostAmount
    );

    set_state_other_cost_amount(value);
  }

  const onBlurOtherCostDescription = () => {
    onChangeTextHandler(
      timeout,
      set_timeout,
      state_description,
      "other_cost_description",
      stateData,
      updateOtherCostAmount
    )
  }

  return (
    <View>
      {/** Header - Packing supplies amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome name="plus" size={18} style={styles.icon} />
          <Text style={styles.title}>Other Cost</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.other_cost.other_cost || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Description and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 2, marginRight: 8, paddingTop: 16 }}>
          {/* <Text style={styles.label}>DESCRIPTION</Text>
          <Item regular style={styles.input}> */}
          <OutlinedTextField
                  label="Description"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => set_state_description(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={state_description}	
                  onBlur={onBlurOtherCostDescription}
                />
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={state_description}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => set_state_description(event.nativeEvent.text)}
              onBlur={() =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  state_description,
                  "other_cost_description",
                  stateData,
                  updateCharges
                )
              }
            /> */}
          {/* </Item> */}
        </View>

        <View style={{ flex: 1, paddingTop: 16 }}>
          {/* <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}> */}
          <OutlinedTextField
                  label="Amount"
                  onSubmitEditing={this.onSubmit}
                  keyboardType="number-pad"
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeOtherCostAmount(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={"$"+ state_other_cost_amount}	
                  onBlur={() => onBlurOtherCostAmount()}
                />
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={`$${state_other_cost_amount}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              keyboardType="decimal-pad"
              onChange={event =>
                onChangeOtherCostAmount(event.nativeEvent.text)
              }
              onBlur={() => onBlurOtherCostAmount()}
            />
          </Item> */}
        </View>
      </View>
    </View>
  );
};

export default OtherCost;
