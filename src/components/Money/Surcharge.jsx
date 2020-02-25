/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React from "react";
import { StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { View, Text, Item, Input } from "native-base";
import { round } from "../../utils/helperFunction";

const Surcharge = ({
  money,
  permissions,
  isComplete,
  onChangeTextHandler,
  updateSurchargeCostAmount,
  updateCharges,
  stateData,
  timeout,
  set_timeout
}) => (
  <View>
    {/** Header - Packing supplies amount */}
    <View style={styles.sectionHeader}>
      <View style={styles.titleAndIcon}>
        <FontAwesome name="plus" size={18} style={styles.icon} />
        <Text style={styles.title}>Surcharge</Text>
      </View>
      <Text style={styles.amount}>
        ${round(parseFloat(money.surcharge.surcharge || 0), 2)}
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
            defaultValue={money.surcharge.description}
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(
                timeout,
                set_timeout,
                event.nativeEvent.text,
                "surcharge_description",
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
            defaultValue={`$${round(
              parseFloat(money.surcharge.surcharge || 0),
              2
            )}`}
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(
                timeout,
                set_timeout,
                event.nativeEvent.text,
                "surcharge_amount",
                stateData,
                updateSurchargeCostAmount
              )
            }
          />
        </Item>
      </View>
    </View>
  </View>
);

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

export default Surcharge;
