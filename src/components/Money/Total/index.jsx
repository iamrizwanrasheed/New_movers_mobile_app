/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { View, Text, Item, Input } from "native-base";

import { round } from "../../../utils/helperFunction";
import styles from "./styles";

const Total = ({
  move,
  money,
  isComplete,
  permissions,
  onChangeTextHandler,
  updateDeposit,
  stateData,
  timeout,
  set_timeout
}) => (
  <View>
    {/* Gray line */}
    <View style={styles.grayLine} />
    <View style={styles.grayLine} />

    {/** Type and Amount */}
    <View style={styles.sectionContainer}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>DEPOSIT</Text>
        <Item regular style={styles.input}>
          <Input
            placeholderTextColor="gray"
            defaultValue={`$${round(parseFloat(money.desposit || 0), 2)}`}
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(
                timeout,
                set_timeout,
                event.nativeEvent.text,
                "deposit",
                stateData,
                updateDeposit
              )
            }
            keyboardType="decimal-pad"
          />
        </Item>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.label}>BALANCE DUE</Text>
        <Text style={styles.total}>
          ${round(parseFloat(move.balance_due || 0), 2)}
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={[styles.label, { textAlign: "right" }]}>TOTAL COST</Text>
        <Text
          style={[styles.total, { textAlign: "right", fontWeight: "bold" }]}
        >
          ${round(parseFloat(move.total_cost || 0), 2)}
        </Text>
      </View>
    </View>
  </View>
);

export default Total;
