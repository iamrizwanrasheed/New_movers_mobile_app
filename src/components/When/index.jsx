/* eslint-disable camelcase */
import React, { useState, useEffect } from "react";
import DatePicker from "react-native-datepicker";
import RNDateTimePicker from "@react-native-community/datetimepicker";
import { Dropdown } from "react-native-material-dropdown";
import DropdownField from "../Dropdown";
import { FontAwesome5 } from "@expo/vector-icons";
import { Form, Item, Label, Text } from "native-base";
import { Button, KeyboardAvoidingView, View } from "react-native";
import { OutlinedTextField } from "rn-material-ui-textfield";
import DateTimePicker from "../DateTimePicker";

import { getDateFormat, getFormattedDateWhenTime, getTimeFormat } from "../../utils/helperFunction";

import CustomInput from "../CustomInput";

import styles from "./stylesNatives";
import { Colors } from "../../constants/colors";
import { ContainerWhenSection } from "./styles";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { TouchableOpacity } from "react-native";

export default function WhenSection({ editShowSave, when }) {
  const [mydate, setDate] = useState(new Date());
  const [moveDate, setMoveDate] = useState(getDateFormat(when.details.move_date));
  const [moveDatePicker, setMoveDatePicker] = useState(false);
  
  const [estimatedTime, setEstimatedTime] = useState(getTimeFormat(when?.time));
  const [timeOfDay, setTimeOfDay] = useState(when?.details.time_range);
  const [notes, setNotes] = useState(when?.note);
  const [vacancyTime, setVacancyTime] = useState(
    when?.start_location?.vacancy_elevator_start
  );
  const [elevatorBookingStop, setElevatorBookingStop] = useState(
    when?.start_location?.vacancy_elevator_stop
  );
  const [elevatorBookingStart, setElevatorBookingStart] = useState(
    when?.start_location?.vacancy_elevator_start
  );
  const [possessionTime, setPossessionTime] = useState(
    when?.stop_location?.possession_time
  );
  const [elevatorBookingStartsec, setElevatorBookingStartsec] = useState(
    when?.stop_location?.possession_elevator_start
  );
  const [elevatorBookingStopsec, setElevatorBookingStopsec] = useState(
    when?.stop_location?.possession_elevator_stop
  );
  // const [disableInput, setDisableInput] = useState(false);
  // const [pickerInput, setPickerInput] = useState(false);
  const [moveTypeAlert, setMoveTypeAlert] = useState(
    when?.details?.time_alert_id
  );
  const [moveTypeAlertImportance, setMoveTypeAlertImportance] = useState(
    when?.details?.time_alert_importance
  );

  
  function editWho(item) {
    // set_disableInput(true);
    editShowSave("when", true, item);
  }

  

  // function Sumbitwhen(data){
  //   set_disableInput(!disableInput);
  //   submitWhendata(data);
  // }

  function onChangeMoveDate(type, val) {
    setMoveDate(val);
    editWho({
      ...when,
      details: {
        ...when.details,
        move_date: val
      }
    });
  }

  function onChangeEstimatedTime(type, val) {
    setEstimatedTime(val);

    editWho({
      ...when,
      time: val
    });
  }

  function onChangetimeOfDay(val) {
    setTimeOfDay(val);

    editWho({
      ...when,
      details: {
        ...when.details,
        time_range: val
      }
    });
  }

  function onChangeNotes(val) {
    setNotes(val);
    editWho({
      ...when,
      note: val
    });
  }

  function onChangevacancyTime(type,val) {
    setVacancyTime(val);

    editWho({
      ...when,
      start_location: {
        ...when.start_location,
        vacancy_time: val
      }
    });
  }

  function onChangeElevatorBookingStop(type,val) {
    setElevatorBookingStop(val);

    editWho({
      ...when,
      start_location: {
        ...when.start_location,
        vacancy_elevator_stop: val
      }
    });
  }

  function onChangeElevatorBookingStart(type, val) {
    setElevatorBookingStart(val);

    editWho({
      ...when,
      start_location: {
        ...when.start_location,
        vacancy_elevator_start: val
      }
    });
  }

  function onChangePossessionTime(type, val) {
    setPossessionTime(val);

    editWho({
      ...when,
      stop_location: {
        ...when.stop_location,
        possession_time: val
      }
    });
  }

  function onChangeElevatorBookingStartsec(type,val) {
    setElevatorBookingStartsec(val);

    editWho({
      ...when,
      stop_location: {
        ...when.stop_location,
        possession_elevator_start: val
      }
    });
  }

  function onChangeElevatorBookingStopsec(type,val) {
    setElevatorBookingStopsec(val);

    editWho({
      ...when,
      stop_location: {
        ...when.stop_location,
        possession_elevator_stop: val
      }
    });
  }

  function onChangeAlert(val) {
    setMoveTypeAlert(val);

    editWho({
      ...when,
      details: {
        ...when.details,
        time_alert_id: val
      }
    });
  }

  function alertType(val) {
    setMoveTypeAlertImportance(val);

    editWho({
      ...when,
      details: {
        ...when.details,
        time_alert_importance: val
      }
    });
  }

  function IconComponent() {
    return (
      <View style={{ position: "absolute", left: 5 }}>
        {/* <FontAwesome5
    name="calendar-alt"
    size={18}
    color="#666666"
  /> */}
      </View>
    );
  }

  return (
    <ContainerWhenSection>
      <KeyboardAvoidingView behavior="padding">
        <Form style={styles.form}>
          {/* <ContentWhoValues > */}
          <View style={{ flexDirection: "row", marginBottom: 5 }}>
            <View style={{ flex: 1.2, marginRight: 4, marginTop: 19 }}>
                     <DateTimePicker 
                        value={moveDate} 
                        label="Move Date" 
                        onChange={onChangeMoveDate} />
               
              
              
                {/* <Label numberOfLines={1} style={styles.labelMoveDate}>
                MOVE DATE
              </Label> */}
              {/* <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal"
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontSize:12
                    }
                  }}
                  date={moveDate}
                  mode="date"
                  placeholder="Move Date"
                  format="DD-MM-YYYY"
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangeMoveDate(date);
                  }}
                />
              </Item> */}
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginRight: 4, marginTop: 19 }}>
              <DateTimePicker label="EST-Start" value={estimatedTime} onChange={onChangeEstimatedTime} mode="time" />
              {/* <Label numberOfLines={1} style={styles.labelMoveDate}>
                EST-START
              </Label>
              <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal"
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal",
                      fontSize:12
                    }
                  }}
                  date={estimatedTime}
                  is24Hour={false}
                  format="hh:mm a"
                  mode="time"
                  placeholder="Est-Start"
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangeEstimatedTime(date);
                  }}
                />
              </Item> */}
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginTop: 19 }}>
              <DropdownField
                label="Time Of Day"
                value={timeOfDay || ""}
                data={[
                  {
                    value: "Morning",
                    label: "Morning"
                  },
                  {
                    value: "Afternoon",
                    label: "Afternoon"
                  },
                  {
                    value: "Evening",
                    label: "Evening"
                  }
                ]}
                action={text => onChangetimeOfDay(text)}
              />
            </View>
          </View>
          
          
          <View style={{ flexDirection: "row", marginTop: 6 }}>
            <View style={{ flex: 1, marginRight: 6 }}>
              {/* <Label numberOfLines={1} style={styles.labelsWhen}>
                {moveTypeAlert ? "WHEN ALERT" : null}
              </Label>
              <OutlinedTextField
                tintColor="#666666"
                baseColor={moveTypeAlert ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                inputContainerStyle={{
                  width: "100%",
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                style={{ height: 25 }}
                placeholder="When Alert"
                onChangeText={text => onChangeAlert(text)}
                value={moveTypeAlert}
              /> */}
              <OutlinedTextField
                  label="Truck"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeAlert(text)}
                  value={moveTypeAlert}
                />
            </View>
            
            
            <View style={{ flex: 1, marginLeft: 6 }}>
              {/* <Label numberOfLines={1} style={styles.labelsWhen}>
                {moveTypeAlertImportance ? "ALERT STATUS" : null}
              </Label> */}

              <DropdownField
                label="Alert Status"
                value={moveTypeAlertImportance || ""}
                data={[
                  {
                    value: "text_success",
                    label: "Info"
                  },
                  {
                    value: "text_warning",
                    label: "Caution"
                  },
                  {
                    value: "text_danger",
                    label: "Warning"
                  }
                ]}
                action={text => alertType(text)}
              />
            </View>
          </View>
          
          
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1, marginTop: 10 }}>
              {/* <Label numberOfLines={1} style={styles.labelsWhen}>
                {notes ? "WHEN NOTES" : null}
              </Label>
              <OutlinedTextField
                tintColor="#666666"
                baseColor={notes ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 20, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                multiline
                inputContainerStyle={styles.whenNotesInputContainerStyle}
                style={{ height: 100 }}
                placeholder="When Notes"
                onChangeText={text => onChangeNotes(text)}
                value={notes}
              /> */}
              <OutlinedTextField
                  label="When Notes"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeNotes(text)}
                  value={notes}
                />
            </View>
          </View>
          
          
          <View
            style={styles.whenLocationContent}
          >
            <MaterialCommunityIcons
              name={"map-marker"}
              size={24}
              color={Colors.blue4}
            />
            <Text style={styles.locationContent}>Pick Up Location</Text>
          </View>

          <View style={{ flexDirection: "row", marginBottom: 10 }}>
            <View style={{ flex: 1, marginRight: 4, marginTop: 19 }}>
              <DateTimePicker label="Vacancy Time" mode="time" value={vacancyTime} onChange={onChangevacancyTime}/>
              {/* <Label numberOfLines={1} style={styles.labelsWhen}>
                {vacancyTime ? "VACANCY TIME" : null}
              </Label>

              <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal"
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontSize:12
                    }
                  }}
                  date={vacancyTime}
                  is24Hour={false}
                  format="hh:mm a"
                  mode="time"
                  // placeholder=" "
                  placeholder="Vacancy Time"
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangevacancyTime(date);
                  }}
                />
              </Item> */}
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginRight: 4, marginTop: 19 }}>
              <DateTimePicker 
                label="Elevator Start" 
                value={elevatorBookingStart} 
                onChange={onChangeElevatorBookingStart}
                mode="time" 
              />
              {/* <Label numberOfLines={1} style={styles.labelsWhenTwo}>
                {elevatorBookingStart ? "ELEVATOR START" : null}
              </Label>
              <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal"
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontSize:12
                    }
                  }}
                  date={elevatorBookingStart}
                  is24Hour={false}
                  format="hh:mm a"
                  mode="time"
                  placeholder="Elevator Start"
                  // placeholder=" "
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangeElevatorBookingStart(date);
                  }}
                />
              </Item> */}
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginTop: 19 }}>
              <DateTimePicker 
                label="Elevator Stop"
                 value={elevatorBookingStop}
                 onChange={onChangeElevatorBookingStop}
                 mode="time"
              />
              {/* <Label numberOfLines={1} style={styles.labelsWhenTwo}>
                {elevatorBookingStop ? "ELEVATOR STOP" : null}
              </Label>
              <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal",
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontSize:12
                    }
                  }}
                  date={elevatorBookingStop}
                  is24Hour={false}
                  format="hh:mm a"
                  mode="time"
                  placeholder="Elevator Stop"
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangeElevatorBookingStop(date);
                  }}
                />
              </Item> */}
            </View>
          </View>
          <View
            style={styles.whenLocationContent}
          >
            {/* <Image style={{width:15,height:15}} source={require('../../images/home.png')} /> */}
            <MaterialCommunityIcons
              name={"map-marker"}
              size={24}
              color={Colors.blue4}
            />
            <Text style={styles.locationContent}>Drop Off Location</Text>
          </View>
          <View style={{ flexDirection: "row", marginBottom: 10 }}>
            <View style={{ flex: 1, marginRight: 4, marginTop: 19 }}>
              <DateTimePicker
                label="POSS-Time"
                mode="time"
                value={possessionTime}
                onChange={onChangePossessionTime}
              />
              {/* <Label numberOfLines={1} style={styles.labelsWhenTwo}>
                {possessionTime ? "POSSESSION TIME" : null}
              </Label>
              <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      marginLeft:10,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal",          
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontSize:12
                    }
                  }}
                  date={possessionTime}
                  is24Hour={false}
                  format="hh:mm a"
                  mode="time"
                  placeholder="Possesstion Time"
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangePossessionTime(date);
                  }}
                />
              </Item> */}
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginRight: 4, marginTop: 19 }}>
              <DateTimePicker
                label="Elevator Start"
                value={elevatorBookingStartsec}
                onChange={onChangeElevatorBookingStartsec}
                mode="time"
              />
              {/* <Label numberOfLines={1} style={styles.labelsWhenTwo}>
                {elevatorBookingStartsec ? "ELEVATOR START" : null}
              </Label>
              <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal",
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontSize:12
                    }
                  }}
                  date={elevatorBookingStartsec}
                  is24Hour={false}
                  format="h:mm a"
                  mode="time"
                  placeholder="Elevator Start"
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangeElevatorBookingStartsec(date);
                  }}
                />
              </Item> */}
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginTop: 19 }}>
              <DateTimePicker
                label="Elevator Stop"
                value={elevatorBookingStopsec}
                onChange={onChangeElevatorBookingStopsec}
                mode="time"
              />
              {/* <Label numberOfLines={1} style={styles.labelsWhenTwo}>
                {elevatorBookingStopsec ? "ELEVATOR STOP" : null}
              </Label>
              <Item style={styles.contentDatePicker}>
                <DatePicker
                  // disabled={disableInput}
                  style={{ width: "100%" }}
                  customStyles={{
                    dateInput: styles.dateInputStyle,
                    placeholderText:{
                      fontSize:12,
                      fontFamily: "OpenSans-bold",
                      fontWeight:"normal"
                    },
                    dateText:{
                      fontFamily: "OpenSans-bold",
                      fontSize:12
                    }
                  }}
                  date={elevatorBookingStopsec}
                  is24Hour={false}
                  format="hh:mm a"
                  mode="time"
                  placeholder="Elevator Stop"
                  confirmBtnText="Confirm"
                  cancelBtnText="Cancel"
                  iconComponent={<IconComponent />}
                  onDateChange={date => {
                    onChangeElevatorBookingStopsec(date);
                  }}
                />
              </Item> */}
            </View>
          </View>
        </Form>
      </KeyboardAvoidingView>
    </ContainerWhenSection>
  );
}
