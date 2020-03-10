/* eslint-disable radix */
/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { View, Text, Picker, Input, Item } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { round } from "../../../utils/helperFunction";

const Discount = ({
  amount,
  notes,
  discountType,
  discount,
  permissions,
  isComplete,
  handleOnChangeTextHandler
}) => {
  const [state_amount, set_state_amount] = useState(
    discountType === "Percent"
      ? parseInt(amount) || 0
      : round(parseFloat(amount || 0), 2)
  );

  useEffect(() => {
    set_state_amount(
      discountType === "Percent"
        ? parseInt(amount) || 0
        : round(parseFloat(amount || 0), 2)
    );
  }, [amount, discountType]);

  function onChangeAmount(value) {
    const cleanValue = value.substring(1);
    set_state_amount(cleanValue);
  }

  function onBlurMount() {
    const value =
      discountType === "Percent"
        ? parseInt(state_amount)
        : round(parseFloat(state_amount || 0), 2);

    console.log(value);

    handleOnChangeTextHandler(value, "amount");
    set_state_amount(value);
  }

  function onChangeDropdown(value) {
    handleOnChangeTextHandler(value, "type");

    set_state_amount(
      value === "Percent"
        ? parseInt(state_amount)
        : round(parseFloat(state_amount || 0), 2)
    );
  }

  return (
    <View>
      {/** Header - Move cost and amount */}
      <View style={styles.sectionHeader}>
        <View style={styles.titleAndIcon}>
          <FontAwesome5 name="tag" size={18} style={styles.icon} />
          <Text style={styles.title}>Discount</Text>
        </View>
        <Text style={styles.amount}>
          -${round(parseFloat(discount || 0), 2)}
        </Text>
      </View>

      {/* Gray line */}
      <View style={styles.grayLine} />

      {/** Type and Amount */}

      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginRight: 8 }}>
          <Text style={styles.label}>TYPE</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              mode="dropdown"
              selectedValue={discountType || "Percent"}
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value => onChangeDropdown(value)}
              style={styles.input}
            >
              <Item label="Percent" value="Percent" />
              <Item label="Hourly" value="Hourly" />
              <Item label="Flat" value="Flat" />
            </Picker>
          </View>
        </View>

        <View style={{ flex: 1, width: "90%" }}>
          <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={styles.input}>
            <Input
              placeholderTextColor="gray"
              defaultValue={
                (discountType === "Percent" ? "%" : "$") + state_amount
              }
              editable={!isComplete && permissions.can_edit_my_moves}
              onChange={event => onChangeAmount(event.nativeEvent.text)}
              onBlur={() => onBlurMount()}
              keyboardType="decimal-pad"
            />
          </Item>
        </View>
      </View>

      {/** Description */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, width: "90%" }}>
          <Text style={styles.label}>DESCRIPTION</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              mode="dropdown"
              selectedValue={notes || "Cash"}
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value => handleOnChangeTextHandler(value, "notes")}
              style={styles.input}
            >
              <Item label="Cash" value="Cash" />
              <Item label="Mid Month" value="Mid Month" />
              <Item label="Settlement" value="Settlement" />
            </Picker>
          </View>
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
    fontSize: 15
  },
  input: {
    width: "99%",
    height: 55,
    backgroundColor: "#ffffff",
    borderColor: "#ccc",
    borderRadius: 5,
    overflow: "hidden"
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  },
  pickerWrapper: {
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: "#ccc",
    overflow: "hidden",
    height: 55,
    backgroundColor: "white"
  }
});

export default Discount;
