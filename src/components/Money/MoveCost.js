import React from "react";
import { View, Text, Item, Input, Picker } from "native-base";
import { StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { getTimeDiff, getFormattedHours } from "../../utils/helperFunction";
import { getTotalHours } from "../../utils/screens/Moves/MoveDetailHelper";
import ButtonTimePicker from "../ButtonTimePicker";
import { round } from "../../utils/helperFunction";

class MoveCost extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    const {
      money,
      permissions,
      when,
      actionName,
      handleActionButton,
      onChangeTextHandler,
      isComplete
    } = this.props;
    return (
      <View>
        {/** Header - Move cost and amount */}
        <View style={styles.sectionHeader}>
          <View style={styles.titleAndIcon}>
            <FontAwesome5 name="cash-register" size={18} style={styles.icon} />
            <Text style={styles.title}>Move Cost</Text>
          </View>
          <Text style={styles.amount}>
            ${round(parseFloat(money.move_cost.move_cost || 0), 2)}
          </Text>
        </View>

        {/* Gray line */}
        <View style={styles.grayLine} />

        {/** Type, Amount and Estimated Time */}
        <View style={styles.sectionContainer}>
          <View style={{ flex: 1, marginRight: 6 }}>
            <Text style={styles.label}>TYPE</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                mode="dropdown"
                selectedValue={
                  money.move_cost.cost_type
                    ? money.move_cost.cost_type
                    : "Hourly"
                }
                enabled={!isComplete && permissions.can_edit_my_moves}
                onValueChange={value =>
                  onChangeTextHandler(value, "move_cost_type")
                }
              >
                <Item label="Hourly" value="Hourly" />
                <Item label="Flat" value="Flat" />
              </Picker>
            </View>
          </View>

          <View style={{ flex: 1, marginRight: 6 }}>
            <Text style={styles.label}>AMOUNT</Text>
            <Item regular style={styles.input}>
              <Input
                placeholderTextColor="gray"
                defaultValue={`$${round(
                  parseFloat(money.move_cost.hourly_rate || 0),
                  2
                )}`}
                editable={!isComplete && permissions.can_edit_my_moves}
                style={styles.input}
                onChange={event =>
                  onChangeTextHandler(
                    event.nativeEvent.text,
                    "move_hourly_rate"
                  )
                }
              />
            </Item>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>MIN TOTAL TIME</Text>
            <ButtonTimePicker
              title="Min Total Time"
              type="min_total_time"
              isEditable={
                !!(
                  (actionName === "start" ||
                    actionName === "stop" ||
                    actionName === "sendInvoice" ||
                    actionName === "submit") &&
                  permissions.can_edit_my_moves
                )
              }
              is24Hour
              value={money.move_cost.minimum_time}
              handleActionButton={handleActionButton}
            />
          </View>
        </View>

        {/** Travel, Break and Total Time */}
        <View style={styles.sectionContainer}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.label}>TRAVEL</Text>
            <ButtonTimePicker
              title="Travel"
              type="travel"
              isEditable={
                !!(
                  (actionName === "start" ||
                    actionName === "stop" ||
                    actionName === "sendInvoice" ||
                    actionName === "submit") &&
                  permissions.can_edit_my_moves
                )
              }
              is24Hour
              value={money.move_cost.travel}
              handleActionButton={handleActionButton}
            />
          </View>

          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.label}>BREAK</Text>
            <ButtonTimePicker
              title="Break"
              type="break"
              isEditable={
                !!(
                  (actionName === "start" ||
                    actionName === "stop" ||
                    actionName === "sendInvoice" ||
                    actionName === "submit") &&
                  permissions.can_edit_my_moves
                )
              }
              is24Hour
              value={money.move_cost.breaks}
              handleActionButton={handleActionButton}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              TOTAL TIME
              {"         "}
            </Text>
            <Text style={styles.total}>
              {getFormattedHours(
                getTotalHours(
                  money.move_cost.breaks,
                  money.move_cost.travel,
                  when.details.estimation_time,
                  "0:00",
                  getTimeDiff(money.start_time, money.stop_time).diffInDecimal
                )
              )}
            </Text>
          </View>
        </View>

        {/** Start, Stop and Work time */}
        <View style={styles.sectionContainer}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.label}>START</Text>
            <ButtonTimePicker
              title="Start"
              type="start"
              isEditable={
                !!(
                  (actionName === "start" ||
                    actionName === "stop" ||
                    actionName === "sendInvoice" ||
                    actionName === "submit") &&
                  permissions.can_edit_my_moves
                )
              }
              is24Hour={false}
              value={money.start_time}
              handleActionButton={handleActionButton}
            />
          </View>

          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={styles.label}>STOP</Text>
            <ButtonTimePicker
              title="Stop"
              type="stop"
              isEditable={
                !!(
                  (actionName === "start" ||
                    actionName === "stop" ||
                    actionName === "sendInvoice" ||
                    actionName === "submit") &&
                  permissions.can_edit_my_moves &&
                  money.start_time
                )
              }
              is24Hour={false}
              value={money.stop_time}
              handleActionButton={handleActionButton}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.label}>
              WORK TIME
              {"       "}{" "}
            </Text>
            <Text style={styles.total}>
              {money.move_cost.hours &&
              money.move_cost.hours !== 0 &&
              money.move_cost.hours !== "0"
                ? money.move_cost.hours
                : "00:00"}
            </Text>
          </View>
        </View>

        {/** Estimated Work time */}
        <View style={styles.sectionContainer}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>ESTIMATED WORK TIME</Text>
            <ButtonTimePicker
              title="Estimated Work Time"
              type="estimated_work_time"
              isEditable={
                !!(
                  (actionName === "start" ||
                    actionName === "stop" ||
                    actionName === "sendInvoice" ||
                    actionName === "submit") &&
                  permissions.can_edit_my_moves
                )
              }
              is24Hour
              value={when.details.estimation_time}
              handleActionButton={handleActionButton}
            />
          </View>
        </View>
      </View>
    );
  }
}

var styles = StyleSheet.create({
  input: {
    height: 55,
    backgroundColor: "#ffffff",
    borderColor: "#ccc",
    borderRadius: 5,
    borderColor: "#ccc",
    overflow: "hidden"
  },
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
  label: {
    fontSize: 12,
    fontWeight: "bold",
    color: "gray"
  },
  total: {
    marginTop: 12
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
  modal: {
    backgroundColor: "white",
    alignSelf: "center",
    flex: 1,
    width: 344,
    borderRadius: 8
  },
  buttonPickerLabel: {
    fontSize: 10,
    textAlign: "left",
    textTransform: "capitalize"
  },
  buttonPicker: {
    borderColor: "#bdbdbd",
    height: 45,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center"
  },
  buttonPickerPlaceHolder: {
    color: "black"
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

export default MoveCost;
