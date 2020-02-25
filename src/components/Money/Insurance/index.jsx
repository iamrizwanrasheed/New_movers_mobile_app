/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useState } from "react";
import { View, Text, Item, Input, Picker } from "native-base";

import { FontAwesome } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";

import styles from "./stylesNatives";

const Insurance = ({
  isComplete,
  permissions,
  money,
  onChangeTextHandler,
  updateInsuranceAmount,
  updateInsuranceValuation,
  stateData,
  timeout,
  set_timeout
}) => {
  const [state_insurance_amount, set_state_insurance_amount] = useState(
    round(parseFloat(money.insurance.amount || 0), 2)
  );

  function onChangeInsurance(value) {
    set_state_insurance_amount(value.substring(1));
  }

  function onBlurInsurance() {
    const value = round(parseFloat(state_insurance_amount || 0), 2);

    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "insurance_amount",
      stateData,
      updateInsuranceValuation
    );

    set_state_insurance_amount(value);
  }

  return (
    <View>
      {/** Header - Packing supplies amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome name="shield" size={18} style={styles.icon} />
          <Text style={styles.title}>Insurance</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.insurance.insurance_cost || 0), 2)}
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
                money.insurance.insurance_type
                  ? money.insurance.insurance_type
                  : "Fixed"
              }
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  value,
                  "insurance_type",
                  stateData,
                  updateInsuranceAmount
                )
              }
              style={styles.input}
            >
              <Item label="Fixed" value="Fixed" />
              <Item label="Rate/K" value="Rate/K" />
              <Item label="¢60/lb" value="¢60/lb" />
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
                (money.insurance.insurance_type === "% of Move Cost"
                  ? "%"
                  : "$") + state_insurance_amount
              }
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeInsurance(event.nativeEvent.text)}
              onBlur={() => onBlurInsurance()}
              keyboardType="decimal-pad"
            />
          </Item>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>VALUATION</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={money.insurance.valuation || 0}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event =>
                onChangeTextHandler(
                  event.nativeEvent.text,
                  "insurance_valuation"
                )
              }
            />
          </Item>
        </View>
      </View>
    </View>
  );
};

export default Insurance;
