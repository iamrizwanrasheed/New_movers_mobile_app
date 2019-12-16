import React from "react";
import { View, Text, Item, Input, Picker } from "native-base";
import { StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { round } from "../../utils/helperFunction";

const Insurance = ({ isComplete, permissions, money, onChangeTextHandler }) => (
  <View>
    {/** Header - Packing supplies amount */}
    <View style={styles.sectionHeader}>
      <View style={styles.titleAndIcon}>
        <FontAwesome name="shield" size={18} style={styles.icon} />
        <Text style={styles.title}>Insurance</Text>
      </View>
      <Text style={styles.amount}>
        ${round(parseFloat(money.insurance.insurance_cost || 0), 2)}
      </Text>
    </View>

    {/* Gray line */}
    <View style={styles.grayLine} />

    {/** Type, Amount and kilometers */}
    <View style={styles.sectionContainer}>
      <View style={{ flex: 1, marginRight: 8 }}>
        <Text style={styles.label}>TYPE</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            mode="dropdown"
            selectedValue={
              money.insurance.insurance_type
                ? money.insurance.insurance_type
                : "Fixed"
            }
            enabled={!isComplete && permissions.can_edit_my_moves}
            onValueChange={value =>
              onChangeTextHandler(value, "insurance_type")
            }
            style={styles.input}
          >
            <Item label="Fixed" value="Fixed" />
            <Item label="Rate/K" value="Rate/K" />
            <Item label="¢60/lb" value="¢60/lb" />
            <Item label="% of Move Cost" value="% of Move Cost" />
          </Picker>
        </View>
      </View>

      <View style={{ flex: 1, marginRight: 8 }}>
        <Text style={styles.label}>AMOUNT</Text>
        <Item regular style={styles.input}>
          <Input
            placeholderTextColor="gray"
            defaultValue={
              (money.insurance.insurance_type === "% of Move Cost"
                ? "%"
                : "$") + round(parseFloat(money.insurance.amount || 0), 2)
            }
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(event.nativeEvent.text, "insurance_amount")
            }
          />
        </Item>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.label}>VALUATION</Text>
        <Item regular style={styles.input}>
          <Input
            placeholderTextColor="gray"
            defaultValue={money.insurance.valuation || 0}
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(event.nativeEvent.text, "insurance_valuation")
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
    width: "99%",
    height: 55,
    borderRadius: 5,
    backgroundColor: "#ffffff"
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

export default Insurance;
