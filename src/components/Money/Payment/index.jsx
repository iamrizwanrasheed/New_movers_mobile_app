/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { View, Text } from "native-base";

import { round } from "../../../utils/helperFunction";
import styles from "./stylesNative";

const Payment = ({ money, payment }) => (
  <View>
    {/** Header - Move cost and amount */}
    <View style={styles.sectionContainer}>
      <Text style={styles.title}>Payment</Text>
      <Text style={styles.amount}>
        ${round(parseFloat(money.payment || 0), 2)}
      </Text>
    </View>

    {/* Gray line */}
    <View style={styles.grayLine} />

    {/** Type and Amount */}
    <View style={styles.sectionContainer}>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>PAYMENT TYPE</Text>
        <Text style={styles.total}>{payment.type_payment}</Text>
      </View>

      <View style={{ flex: 1, width: "90%" }}>
        <Text style={styles.label}>RECEIVED BY</Text>
        <Text style={styles.total}>{payment.receiver}</Text>
      </View>

      <View style={{ flex: 1, width: "90%" }}>
        <Text style={styles.label}>AMOUNT RECEIVED</Text>
        <Text style={styles.total}>
          ${round(parseFloat(money.payment || 0), 2)}
        </Text>
      </View>
    </View>
  </View>
);

export default Payment;
