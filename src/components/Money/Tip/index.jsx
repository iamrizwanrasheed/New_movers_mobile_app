/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { View, Text, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { OutlinedTextField } from "rn-material-ui-textfield";
import { round } from "../../../utils/helperFunction";
import styles from "./stylesNatives";
import { Colors } from "../../../constants/colors";

function Tip({
  money,
  permissions,
  isComplete,
  onChangeTextHandler,
  updateTipCostAmount,
  stateData,
  timeout,
  set_timeout
}) {
  const [state_tip_amount, set_state_tip_amount] = useState(
    round(parseFloat(money.tip.amount || 0), 2)
  );

  function onChangeTip(value) {
    set_state_tip_amount(value.substring(0,3));
  }

  useEffect(() => {
    set_state_tip_amount(round(parseFloat(money.tip.amount || 0), 2));
  }, [money.tip.amount]);

  function onBlurTip() {
    const value = round(parseFloat(state_tip_amount || 0), 2);

    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "tip_amount",
      stateData,
      updateTipCostAmount
    );

    set_state_tip_amount(value);
  }

  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome5 name="hand-holding-usd" size={18} style={styles.icon} />
          <Text style={styles.title}>Tip</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.tip.tip_cost || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginTop: 10 }}>
          {/* <Text style={styles.label}>TIP</Text> */}
          {/* <Item regular style={styles.input}> */}
            {/* <Input
              placeholderTextColor="gray"
              defaultValue={`$${state_tip_amount}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeTip(event.nativeEvent.text)}
              onBlur={() => onBlurTip()}
              keyboardType="decimal-pad"
            /> */}
            <OutlinedTextField
                  label="TIP"
                  keyboardType="numeric"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeTip(text)}
                  value={state_tip_amount}
                  onBlur={() => onBlurTip()}
                />
          {/* </Item> */}
        </View>
      </View>
    </View>
  );
}

export default Tip;
