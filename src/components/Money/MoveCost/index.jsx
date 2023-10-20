/* eslint-disable camelcase */
/* eslint-disable react/jsx-one-expression-per-line */
import React, { useEffect, useState } from "react";
import { View, Text, Item, Input, Picker } from "native-base";
import { FontAwesome5, AntDesign } from "@expo/vector-icons";
import {
  getTimeDiff,
  // getFormattedHours,
  round
} from "../../../utils/helperFunction";
import {
  // getTotalHours,
  getTotalHoursForShow
} from "../../../utils/screens/Moves/MoveDetailHelper";
import ButtonTimePicker from "../../ButtonTimePicker";
import { Button, Modal, TouchableOpacity } from "react-native";
//import DatePicker from 'react-native-date-picker'
import styles from "./stylesNatives";
import DropdownField from "../../Dropdown";
import DateTimePicker from "../../DateTimePicker";
import { OutlinedTextField } from "rn-material-ui-textfield";
import { Colors } from "../../../constants/colors";
import TimeModal from "../../TimeModal";
import TimeInput from "../../TimeInput";


function MoveCost({
  money,
  permissions,
  what,
  when,
  actionName,
  handleActionButton,
  isComplete,
  onChangeTextHandler,
  updateMoveCostType,
  updateMoveHourlyRate,
  updateMoveCargoWeight,
  stateData,
  timeout,
  set_timeout
}) {
  
  const [isEstiModalVisible, setEstiModalVisible] = useState(false);
  const [isTravelModalVisible, setTravelModalVisible] = useState(false);
  const [isBreakModalVisible, setBreakModalVisible] = useState(false);

  const [state_move_cost, set_state_move_cost] = useState(
    round(parseFloat(money.move_cost.hourly_rate || 0), 2)
  );

  function onChangeMoveCost(value) {
    // let valueIn = value.replace("$", "");
    set_state_move_cost(value);
  }
const setDollarSign = (value) => {
  if (value.includes("$")){
    return value;
  }else {
    return "$"+value;
  }
}

  useEffect(() => {
    set_state_move_cost(round(parseFloat(money.move_cost.hourly_rate || 0), 2));
  }, [money.move_cost.hourly_rate]);

  function onBlurMoveCost() {
    const value = round(parseFloat(state_move_cost || 0), 2);

  onChangeTextHandler(
    timeout,
    set_timeout,
    value,
    "move_hourly_rate",
    stateData,
    updateMoveHourlyRate
  )

    set_state_move_cost(value);
  }

  const getTimeDifference = () => {
    const [d, m, y] = when?.date?.split("/");
    
    const dateString1 = `20${y}-${m}-${d}T${getFormat(money?.start_time)}`;
    const dateString2 = `20${y}-${m}-${d}T${getFormat(money?.stop_time)}`;

    // Convert date strings to Date objects
    const date1 = new Date(dateString1 + "Z");
    const date2 = new Date(dateString2 + "Z");

    // Calculate the time difference in milliseconds
    const timeDifference = date2 - date1;
    // Convert the time difference to minutes

    const minutesDifference = timeDifference / (1000 * 60);
    if (when?.date && money?.start_time && money?.stop_time){
      return minutesDifference;
    }
    
    return 0;
  }

  const estWorkTime = () => {
    if(when.details.estimation_time) {
      const estWorkTime = when?.details?.estimation_time?.split(":");
      const estMinutes = (parseInt(estWorkTime?.[0]) * 60) + parseInt(estWorkTime?.[1]);
      return estMinutes
  }
}

  const getFormat = (time) => {
    if (time?.includes("PM")){
      const time1 = time?.replace(" PM","")?.split(":");
      if (+time1?.[0] !== 12) {
        return (+time1?.[0] + 12) + ":" + time1?.[1] ;
      }
     return time1?.[0] + ":" + time1?.[1] ;
    }

    return time?.replace(" AM", "");
  }
  
  const getEstimatedTime = (time1, time2) => {

    const estTime = +time1 + +time2;
    const hours = (estTime / 60)?.toString()?.split(".")[0];
    const remainingMinutes = (estTime % 60)?.toString();

    if (hours?.includes("-") && remainingMinutes?.includes("-")) {
      return `${hours}:${remainingMinutes?.replace("-", "")}`
    }

    return `${hours}:${remainingMinutes > 10 ? remainingMinutes : "0"+remainingMinutes}`;
  }

  const getTravelBreakDifference = () => {
    const [travelHours, travelMinutes] = money?.move_cost?.travel?.split(":");
    const [breakHours, breakMinutes] = money?.move_cost?.breaks?.split(":");
    const calHour = travelHours - breakHours;
    const calMinutes = travelMinutes - breakMinutes;
    
    if(money?.move_cost?.travel !== "0:0" && money?.move_cost?.breaks != "0:00"){
      return (calHour*60)+calMinutes;
    }
    return 0
  }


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
        <View style={{ flex: 1, marginRight: 8, marginTop: 15 }}>
        <DropdownField
                label="Type"
                value={money.move_cost.cost_type || "Hourly"}       
                data={[
                  {
                    label:"1 Mover Hourly", value:"1 Mover Hourly"
                  },
                  {
                    label:"2 Mover Hourly", value:"2 Mover Hourly"
                  },
                  {
                    label:"3 Mover Hourly", value:"3 Mover Hourly"
                  },
                  {
                    label:"3+ Mover Hourly", value:"3+ Mover Hourly"
                  },
                  {
                    label:"Hourly", value:"Hourly"
                  },
                  {
                    label:"Flat", value:"Flat"
                  },
                  {
                    label:"$ Per Pound", value:"$ Per Pound"
                  }
                ]}
                 disable={!(!isComplete && permissions.can_edit_my_moves)}
                action={value => onChangeTextHandler(
                  timeout,
                  set_timeout,
                  value,
                  "move_cost_type",
                  stateData,
                  updateMoveCostType
                )}
              />
          {/* <Text style={styles.label}>TYPE</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              mode="dropdown"
              style={styles.input}
              selectedValue={money.move_cost.cost_type || "Hourly"}
              enabled={!isComplete && permissions.can_edit_my_moves}
              onValueChange={value =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  value,
                  "move_cost_type",
                  stateData,
                  updateMoveCostType
                )
              }
            >
              <Item label="1 Mover Hourly" value="1 Mover Hourly" />
              <Item label="2 Mover Hourly" value="2 Mover Hourly" />
              <Item label="3 Mover Hourly" value="3 Mover Hourly" />
              <Item label="3+ Mover Hourly" value="3+ Mover Hourly" />
              <Item label="Hourly" value="Hourly" />
              <Item label="Flat" value="Flat" />
              <Item label="$ Per Pound" value="$ Per Pound" />
            </Picker>
          </View> */}
        </View>

        <View style={{ flex: 1, marginRight: 8, marginTop: 15 }}>
          <OutlinedTextField
            label="Amount"
            keyboardType="default"
            onSubmitEditing={this.onSubmit}
            textColor={Colors.formtext}
            tintColor={Colors.formhighlight}
            baseColor={Colors.formoutline}
            editable={!isComplete && permissions.can_edit_my_moves}
            onChangeText={text => onChangeMoveCost(text)}
            value={setDollarSign(state_move_cost)}
            onBlur={event => {
              onChangeTextHandler(
                timeout,
                set_timeout,
                event._dispatchInstances?.memoizedProps?.value,
                "move_hourly_rate",
                stateData,
                updateMoveHourlyRate
              )
            }}
          />
          {/* <Text style={styles.label}>AMOUNT</Text>
          <Item regular style={{...styles.input,flexDirection:'row'}}>
            <Text style={{paddingLeft:10,paddingTop:3}}>$</Text>
            <Input
              placeholderTextColor="gray"
              // defaultValue={`$${round(
              //   parseFloat(money.move_cost.hourly_rate || 0),
              //   2
              // )}`}
              editable={!isComplete && permissions.can_edit_my_moves}
              style={{...styles.input,paddingLeft:0}}
              // defaultValue={`$${state_move_cost}`}
              value={`${state_move_cost}`}
              onChange={event => onChangeMoveCost(event.nativeEvent.text)}
              // onBlur={() => onBlurMoveCost()}
              onBlur={event =>
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  event.nativeEvent.text,
                  "move_hourly_rate",
                  stateData,
                  updateMoveHourlyRate
                )
              }
              keyboardType="decimal-pad"
            />
          </Item> */}
        </View>

        <View style={{ flex: 1, marginTop: 15 }}>
          {/* <Text style={styles.label}>
            {money.move_cost.cost_type === "$ Per Pound"
              ? "WEIGHT (LBS)"
              : "MIN TOTAL TIME"}
          </Text> */}

          {money.move_cost.cost_type === "$ Per Pound" ? (
            <OutlinedTextField
              label="Amount"
              keyboardType="default"
              onSubmitEditing={this.onSubmit}
              textColor={Colors.formtext}
              tintColor={Colors.formhighlight}
              baseColor={Colors.formoutline}
              editable={!isComplete && permissions.can_edit_my_moves}
              onChangeText={event =>
                      onChangeTextHandler(
                        timeout,
                        set_timeout,
                        event.nativeEvent.text,
                        "cargo_weight",
                        stateData,
                        updateMoveCargoWeight
                      )
                    }
              value={`$${what.cargo_weight || 0}`}
              onBlur={event => {
                onChangeTextHandler(
                  timeout,
                  set_timeout,
                  event.nativeEvent.text,
                  "move_hourly_rate",
                  stateData,
                  updateMoveHourlyRate
                )
              }}
            />
            // <Item regular style={styles.input}>
            //   <Input
            //     placeholderTextColor="gray"
            //     defaultValue={`${what.cargo_weight || 0}`}
            //     editable={!isComplete && permissions.can_edit_my_moves}
            //     style={styles.input}
            //     onChange={event =>
            //       onChangeTextHandler(
            //         timeout,
            //         set_timeout,
            //         event.nativeEvent.text,
            //         "cargo_weight",
            //         stateData,
            //         updateMoveCargoWeight
            //       )
            //     }
            //     keyboardType="decimal-pad"
            //   />
            // </Item>
          ) : (
            <DateTimePicker
              label="Min Total Time"
              type="min_total_time"
              format={false}
              disabled={
                !(
                  (actionName === "start" ||
                    actionName === "stop" ||
                    actionName === "Send Invoice" ||
                    actionName === "submit") &&
                  permissions.can_edit_my_moves
                )
              }
              textPosition="flex-start"
              mode="time"
              value={money.move_cost.minimum_time}
              onChange={handleActionButton}
            />
          )}
        </View>
      </View>

      {/** Travel, Break and Total Time */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginRight: 8, marginTop: 15 }}>
          {/* <Text style={styles.label}>TRAVEL</Text> */}

          {/* <DateTimePicker
            label="Travel"
            type="travel"
            format={false}
            disabled={
              !(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            mode="time"
            textPosition="flex-start"
            value={money.move_cost.travel}
            onChange={handleActionButton}
          /> */}

          <TimeInput 
            label="Travel"
            disabled={
              !(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            onPress={() => setTravelModalVisible(!isBreakModalVisible)}
            value={money.move_cost.travel}
            textPosition="flex-start"
          />
        </View>

        <View style={{ flex: 1, marginRight: 8, marginTop: 15 }}>
          {/* <DateTimePicker
            label="Break"
            type="break"
            format={false}
            disabled={
              !(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            textPosition="flex-start"
            mode="time"
            value={money.move_cost.breaks}
            onChange={handleActionButton}
          /> */}

          <TimeInput 
            label="Break"
            disabled={
              !(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            onPress={() => setBreakModalVisible(!isBreakModalVisible)}
            value={money.move_cost.breaks}
            textPosition="flex-start"
          />
          {/* <Text style={styles.label}>BREAK</Text>
          <ButtonTimePicker
            title="Break"
            type="break"
            isEditable={
              !!(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            is24Hour={false}
            value={money.move_cost.breaks}
            handleActionButton={handleActionButton}
          /> */}
        </View>

        {/* this edition */}

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Total Time</Text>
          <Text style={styles.total}>
            {/* {getFormattedHours(
              getTotalHours(
                money.move_cost.breaks,
                money.move_cost.travel,
                when.details.estimation_time,
                "0:00",
                getTimeDiff(money.start_time, money.stop_time).diffInDecimal
              )
            )} */}
            {getEstimatedTime(getTimeDifference() == 0 ? estWorkTime() : getTimeDifference() , getTravelBreakDifference())}
          </Text>
        </View>
      </View>

      {/** Start, Stop and Work time */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginRight: 8, marginTop: 15 }}>
          <DateTimePicker 
            label="Start"
            type="start"
            format={false}
            mode="time"
            textPosition="flex-start"
            disabled={
              !(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            value={money.start_time}
            onChange={handleActionButton}
          />
          {/* <Text style={styles.label}>START</Text>
          <ButtonTimePicker
            title="Start"
            type="start"
            isEditable={
              !!(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            is24Hour={false}
            value={money.start_time}
            handleActionButton={handleActionButton}
          /> */}
        </View>

        <View style={{ flex: 1, marginRight: 8, marginTop: 15 }}>
          <DateTimePicker 
            label="Stop"
            value={money.stop_time}
            format={false}
            disabled={
              !(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves &&
                money.start_time
              )
            }
            mode="time"
            textPosition="flex-start"
            onChange={handleActionButton}
            type="stop"
          />
          {/* <Text style={styles.label}>STOP</Text>
          <ButtonTimePicker
            title="Stop"
            type="stop"
            isEditable={
              !!(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves &&
                money.start_time
              )
            }
            is24Hour={false}
            value={money.stop_time}
            handleActionButton={handleActionButton}
          /> */}
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Work Time</Text>
          <Text style={styles.total}>
            {getEstimatedTime(getTimeDifference(), 0)}
          </Text>
        </View>
      </View>

      {/** Estimated Work time */}
      <View style={styles.sectionContainer}>
        <View style={{ flex: 1, marginTop: 10 }}>
          {/* <DateTimePicker 
            label="ESTIMATED WORK TIME"
            disabled={!(
              (actionName === "start" ||
                actionName === "stop" ||
                actionName === "Send Invoice" ||
                actionName === "submit") &&
              permissions.can_edit_my_moves
            )}
            mode="time"
            value={when.details.estimation_time}
            onChange={handleActionButton}
            textPosition="flex-start"
            type="estimated_work_time"
          /> */}
          <TimeInput 
            label="ESTIMATED WORK TIME" 
            disabled={!(
              (actionName === "start" ||
                actionName === "stop" ||
                actionName === "Send Invoice" ||
                actionName === "submit") &&
              permissions.can_edit_my_moves
            )}
            onPress={() => setEstiModalVisible(!isEstiModalVisible)}
            value={when.details.estimation_time} 
            textPosition="flex-start"
          />
          {/* <Text style={styles.label}>ESTIMATED WORK TIME</Text>
          <ButtonTimePicker
            title="Estimated Work Time"
            type="estimated_work_time"
            isEditable={
              !!(
                (actionName === "start" ||
                  actionName === "stop" ||
                  actionName === "Send Invoice" ||
                  actionName === "submit") &&
                permissions.can_edit_my_moves
              )
            }
            is24Hour
            value={when.details.estimation_time}
            handleActionButton={handleActionButton}
          /> */}
        </View>
      </View>

      {isTravelModalVisible &&
        <TimeModal
          animationType="fade"
          onOkPress={(hours, minutes) => {
            handleActionButton("travel", `${hours}:${minutes}`)
            setTravelModalVisible(!isTravelModalVisible)
          }}
          value={money.move_cost.travel}
          transparent={true}
          visible={isTravelModalVisible}
          onRequestClose={()=> setTravelModalVisible(!isTravelModalVisible)}
        />
      }
      
      {isBreakModalVisible &&
        <TimeModal
          animationType="fade"
          onOkPress={(hours, minutes) => {
            handleActionButton("break", `${hours}:${minutes}`)
            setBreakModalVisible(!isBreakModalVisible)
          }}
          value={money?.move_cost?.breaks}
          transparent={true}
          visible={isBreakModalVisible}
          onRequestClose={()=> setBreakModalVisible(!isBreakModalVisible)}
        />
      }

      {isEstiModalVisible &&
        <TimeModal
          animationType="fade"
          onOkPress={(hours, minutes) => {
            handleActionButton("estimated_work_time", `${hours}:${minutes}`)
            setEstiModalVisible(!isEstiModalVisible)
          }}
          value={when.details.estimation_time}
          transparent={true}
          visible={isEstiModalVisible}
          onRequestClose={()=> setEstiModalVisible(!isEstiModalVisible)}
        />
      }
    </View>
  );
}

export default MoveCost;
