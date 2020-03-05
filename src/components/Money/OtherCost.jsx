/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { View, Text, Item, Input } from "native-base";
import { round } from "../../utils/helperFunction";

const OtherCost = ({
  money,
  permissions,
  isComplete,
  onChangeTextHandler,
  updateOtherCostAmount,
  updateCharges,
  stateData,
  timeout,
  set_timeout
}) => {
  const [state_description, set_state_description] = useState(
    money.other_cost.description || ""
  );
  const [state_other_cost_amount, set_state_other_cost_amount] = useState(
    round(parseFloat(money.other_cost.other_cost || 0), 2)
  );

  useEffect(() => {
    set_state_other_cost_amount(
      round(parseFloat(money.other_cost.other_cost || 0), 2)
    );
  }, [money.other_cost.other_cost]);

  useEffect(() => {
    set_state_description(money.other_cost.description || "");
  }, [money.other_cost.description]);

  function onChangeOtherCostAmount(value) {
    const cleanValue = value.substring(1);
    set_state_other_cost_amount(cleanValue);
  }

  function onBlurOtherCostAmount() {
    const value = round(parseFloat(state_other_cost_amount || 0), 2);
    onChangeTextHandler(
      timeout,
      set_timeout,
      value,
      "other_cost_amount",
      stateData,
      updateOtherCostAmount
    );

    set_state_other_cost_amount(value);
  }

  return (
    <View>
      {/** Header - Packing supplies amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome name="plus" size={18} style={styles.icon} />
          <Text style={styles.title}>Other Cost</Text>
        </View>
        <Text style={styles.amount}>
          ${round(parseFloat(money.other_cost.other_cost || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Description and Amount */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 2, marginRight: 8 }}>
          <Text style={styles.label}>DESCRIPTION</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={state_description}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={
                event => set_state_description(event.nativeEvent.text)
                // onChangeTextHandler(
                //   timeout,
                //   set_timeout,
                //   event.nativeEvent.text,
                //   "other_cost_description",
                //   stateData,
                //   updateCharges
                // )
              }
              onBlur={() =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  state_description,
                  "other_cost_description",
                  stateData,
                  updateCharges
                )
              }
            />
          </Item>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={`$${state_other_cost_amount}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              keyboardType="decimal-pad"
              onChange={event =>
                onChangeOtherCostAmount(event.nativeEvent.text)
              }
              onBlur={() => onBlurOtherCostAmount()}
            />
          </Item>
        </View>
      </View>
    </View>
  );
};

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
    height: 55,
    borderRadius: 5,
    backgroundColor: "#ffffff"
  },
  fullInput: {
    width: 350,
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

export default OtherCost;
