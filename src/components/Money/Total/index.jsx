/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { View, Text, Item, Input } from "native-base";

import { round } from "../../../utils/helperFunction";
import styles from "./styles";

const Total = ({
  move,
  money
}) => (
  <View>
      <View style={styles.sectionContainer}>
        <Text style={styles.title}>Total Cost</Text>
        <Text style={styles.amount}>
        ${round(parseFloat(move.total_cost || 0), 2)}
        </Text>
     </View>
     <View style={styles.grayLine} />
     <View style={styles.grayLine} />
    <View style={styles.BottomContainer}>
      <View style={{ flex: 1}}>
        <Text style={[styles.label,{fontWeight:'bold'}]}>Deposit</Text>
        <Text
          style={styles.total}
        >
        {`$${round(parseFloat(money.desposit || 0), 2)}`}
        </Text>
        </View>
        <View style={{ flex: 1}}>
        <Text style={[styles.label, { textAlign: "right" }]}>BALANCE DUE</Text>
        <Text
          style={[styles.total, { textAlign: "right" }]}
        >
         ${round(parseFloat(move.balance_due || 0), 2)}
        </Text>
      </View>
    </View>
  </View>
);

export default Total;