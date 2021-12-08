/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { View, Text, Item, Input } from "native-base";
import { MaterialIcons } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";
import styles from "./styles";

const Deposit = ({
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
    {/** Header - Move cost and amount */}
    <View style={styles.sectionContainer}>
      <View style={styles.titleAndIcon}>
        <MaterialIcons name="account-balance" size={18} style={styles.icon} />
        <Text style={styles.title}>Deposit</Text>
      </View>
      <Text style={styles.amount}>
      {`$${round(parseFloat(money.desposit || 0), 2)}`}
      </Text>
    </View>

    {/* Gray line */}
    <View style={styles.grayLine} />
    <View>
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
  </View>
);

export default Deposit;
