/* eslint-disable react/jsx-one-expression-per-line */
/* eslint-disable camelcase */
import React, { useState } from "react";

import { View, Text, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { showAlert, round } from "../../../utils/helperFunction";
import { OutlinedTextField } from "rn-material-ui-textfield";
import { Colors } from "../../../constants/colors";
import styles from "./stylesNatives";

export default function Settlement({
  money,
  permissions,
  isComplete,
  onChangeTextHandler,
  updateSettlementCostAmount,
  stateData,
  state_timeout,
  state_set_timeout
}) {
  const [timeout, set_timeout] = useState(0);
  const [amount, setAmount] = useState(round(
    parseFloat(money.settlement.amount || 0),
    2
  ) || "0.00")
  function openSettlementConfirmationModal(value) {
    setAmount(value)
    if (timeout) clearTimeout(timeout);
    set_timeout(
      setTimeout(() => {
        showAlert(
          () =>
            onChangeTextHandler(
              state_timeout,
              state_set_timeout,
              `true_${value}`,
              "settlement_amount",
              stateData,
              updateSettlementCostAmount
            ),
          () =>
            onChangeTextHandler(
              state_timeout,
              state_set_timeout,
              `false_${value}`,
              "settlement_amount",
              stateData,
              updateSettlementCostAmount
            ),
          () => "Settlement",
          "Send Messages?"
        );
      }, 1500)
    );
  }

  return (
    <View>
      {/** Header - Settlement amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome5 name="clipboard" size={18} style={styles.icon} />
          <Text style={styles.title}>Settlement</Text>
        </View>
        <Text style={styles.amount}>
          -${round(parseFloat(money.settlement.amount || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, width: "90%" , paddingTop: 19}}>
          {/* <Text style={styles.label}>AMOUNT</Text> */}
          <OutlinedTextField
                  label="Amount"
                  onSubmitEditing={this.onSubmit}
                  keyboardType="number-pad"
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => openSettlementConfirmationModal(text)}
                  editable={!isComplete && permissions.can_edit_my_moves}
                  value={amount}
                />
          {/* <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={`$${round(
                parseFloat(money.settlement.amount || 0),
                2
              )}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event =>
                openSettlementConfirmationModal(event.nativeEvent.text)
              }
              keyboardType="decimal-pad"
            />
          </Item> */}
        </View>
      </View>
    </View>
  );
}
