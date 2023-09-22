/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { View, Text, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";

import { round } from "../../../utils/helperFunction";
import { OutlinedTextField } from "rn-material-ui-textfield";
import styles from "./stylesNatives";
import { Colors } from "../../../constants/colors";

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
  const [state_ferries, set_state_ferries] = useState(
    round(parseFloat(money.ferries.amount || 0), 2)
  );

  function onChangeFerries(value) {
    set_state_ferries(value.substring(1));
  }

  useEffect(() => {
    set_state_ferries(round(parseFloat(money.ferries.amount || 0), 2));
  }, [money.ferries.amount]);

  function onBlurFerries() {
    const value = round(parseFloat(state_ferries || 0), 2);

    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "ferry_amount",
      stateData,
      updateFerryCostAmount
    );

    set_state_ferries(value);
  }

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
        <View style={{ flex: 1, width: "90%", paddingTop: 16 }}>
          {/* <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}> */}
          <OutlinedTextField
                  label="Amount"
                  keyboardType="number-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeFerries(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={"$" +state_ferries}
                  onBlur={() => onBlurFerries()}	
                />
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={`$${state_ferries}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeFerries(event.nativeEvent.text)}
              onBlur={() => onBlurFerries()}
              keyboardType="decimal-pad"
            />
          </Item> */}
        </View>
      </View>
    </View>
  );
}
