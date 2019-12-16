import React from "react";
import { View, Text, Item, Input, Picker } from "native-base";
import { StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { round } from "../../utils/helperFunction";

const Fuel = ({ isComplete, permissions, money, onChangeTextHandler }) => (
  <View>
    {/** Header - Packing supplies amount */}
    <View style={styles.sectionHeader}>
      <View style={styles.titleAndIcon}>
        <MaterialCommunityIcons name="fuel" size={18} style={styles.icon} />
        <Text style={styles.title}>Fuel</Text>
      </View>
      <Text style={styles.amount}>
        ${round(parseFloat(money.fuel.fuel_cost || 0), 2)}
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
              money.fuel.fuel_type ? money.fuel.fuel_type : "Percent"
            }
            enabled={!isComplete && permissions.can_edit_my_moves}
            onValueChange={value => onChangeTextHandler(value, "fuel_type")}
            style={styles.input}
          >
            <Item label="Fixed" value="Fixed" />
            <Item label="$/Km" value="$/Km" />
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
              (money.fuel.fuel_type === "% of Move Cost" ? "%" : "$") +
              round(parseFloat(money.fuel.amount || 0), 2)
            }
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(event.nativeEvent.text, "fuel_amount")
            }
          />
        </Item>
      </View>

      <View style={{ flex: 1, width: "90%" }}>
        <Text style={styles.label}>KILOMETERS</Text>
        <Item regular style={styles.input}>
          <Input
            placeholderTextColor="gray"
            defaultValue={`${money.fuel.kilometers || 0} km`}
            editable={!isComplete && permissions.can_edit_my_moves}
            onChange={event =>
              onChangeTextHandler(event.nativeEvent.text, "fuel_kilometers")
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

export default Fuel;
