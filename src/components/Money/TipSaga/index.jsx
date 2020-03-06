/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { View, Text, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";

function Tip({
  money,
  permissions,
  isComplete,
  onChangeTextHandler,
  dispatch,
  updateTipCostAmount,
  stateData,
  timeout,
  set_timeout
}) {
  const [state_tip_amount, set_state_tip_amount] = useState(
    round(parseFloat(money.tip.amount || 0), 2)
  );

  function onChangeTip(value) {
    set_state_tip_amount(value.substring(1));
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
      updateTipCostAmount,
      dispatch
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
        <View style={{ flex: 1, width: "90%" }}>
          <Text style={styles.label}>TIP</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={`$${state_tip_amount}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeTip(event.nativeEvent.text)}
              onBlur={() => onBlurTip()}
              keyboardType="decimal-pad"
            />
          </Item>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grayLine: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    marginTop: 5,
    marginBottom: 10
  },
  sectionContainer: {
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  sectionHeader: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  titleAndIcon: {
    flexDirection: "row",
    alignItems: "baseline"
  },
  title: {
    marginLeft: 5,
    fontSize: 15,
    fontWeight: "bold"
  },
  icon: {
    color: "gray",
    paddingBottom: 2
  },
  amount: {
    fontSize: 15,
    fontWeight: "bold"
  },
  input: {
    width: "99%",
    height: 55,
    borderRadius: 5,
    backgroundColor: "#ffffff"
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  }
});

export default Tip;
