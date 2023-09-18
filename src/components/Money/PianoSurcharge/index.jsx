/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { View, Text, Item, Input } from "native-base";

import { round } from "../../../utils/helperFunction";
import { OutlinedTextField } from "rn-material-ui-textfield";
import { Colors } from "../../../constants/colors";
import styles from "./stylesNative";

const pianoSurcharge = ({
  isComplete,
  money,
  onChangeTextHandler,
  permissions,
  timeout,
  set_timeout,
  stateData,
  updateCharges,
  updatePianoSurchargeCostAmount,
  pianoSurchargeAmountList,
  pianoSurchargeDescriptionList
}) => {
  const [state_surcharge, set_state_surcharge] = useState(
    round(parseFloat(money.piano_surcharge?.amount || 0), 2)
  );
  useEffect(() => {
    set_state_surcharge(
      round(parseFloat(money.piano_surcharge?.amount || 0), 2)
    );
  }, [money.piano_surcharge?.amount]);

  function onChangeSurcharge(value) {
    set_state_surcharge(value.substring(1));
  }

  function onBlurSurcharge() {
    const value = round(parseFloat(state_surcharge || 0), 2);

    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "piano_surcharge_amount",
      stateData,
      updatePianoSurchargeCostAmount
    );

    set_state_surcharge(value);
  }

  return (
    <View>
      {/** Header - Packing supplies amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome name="plus" size={18} style={styles.icon} />
          <Text style={styles.title}>Piano Surcharge</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.piano_surcharge?.amount || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Description and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 2, marginRight: 8, paddingTop: 16 }}>
          {/* <Text style={styles.label}>DESCRIPTION</Text> */}
          <OutlinedTextField
                  label="Description"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeTextHandler(
                    timeout,
                    set_timeout,
                    text,
                    "piano_surcharge_description",
                    stateData,
                    updateCharges
                  )}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={money.piano_surcharge?.description}	
                />
          {/* <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={money.piano_surcharge?.description}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  event.nativeEvent.text,
                  "piano_surcharge_description",
                  stateData,
                  updateCharges
                )
              }
            />
          </Item> */}
        </View>

        <View style={{ flex: 1, paddingTop: 16 }}>
          {/* <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}> */}
          <OutlinedTextField
                  label="Amount"
                  keyboardType="number-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeSurcharge(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  onBlur={() => onBlurSurcharge()}
                  value={"$"+state_surcharge}	
                />
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={`$${state_surcharge}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeSurcharge(event.nativeEvent.text)}
              onBlur={() => onBlurSurcharge()}
              keyboardType="decimal-pad"
            /> */}
          {/* </Item> */}
        </View>
      </View>
    </View>
  );
};

export default pianoSurcharge;
