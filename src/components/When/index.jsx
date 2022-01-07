/* eslint-disable camelcase */
import React, { useState } from "react";
import DatePicker from "react-native-datepicker";

import { Dropdown } from "react-native-material-dropdown";
import { FontAwesome5 } from "@expo/vector-icons";
import { Form, Item, Label, Text } from "native-base";
import { KeyboardAvoidingView, View } from "react-native";
// import { OutlinedTextField } from "rn-material-ui-textfield";

import { getFormattedDateWhenTime } from "../../utils/helperFunction";

import CustomInput from "../CustomInput";

import styles from "./stylesNatives";
import { ContainerWhenSection } from "./styles";

export default function WhenSection({ editShowSave, when }) {
  const [moveDate, setMoveDate] = useState(
    getFormattedDateWhenTime(when.details.move_date)
  );
  const [estimatedTime, setEstimatedTime] = useState(when?.time);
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

  // useEffect(() => {
  //   setStateWhen(when);
  // }, [when]);

  function editWho(item) {
    // set_disableInput(true);
    editShowSave("when", true, item);
  }

  // function Sumbitwhen(data){
  //   set_disableInput(!disableInput);
  //   submitWhendata(data);
  // }

  function onChangeMoveDate(val) {
    setMoveDate(val);
    editWho({
      ...when,
      details: {
        ...when.details,
        move_date: val
      }
    });
  }

  function onChangeEstimatedTime(val) {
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

  function onChangevacancyTime(val) {
    setVacancyTime(val);

    editWho({
      ...when,
      start_location: {
        ...when.start_location,
        vacancy_time: val
      }
    });
  }

  function onChangeElevatorBookingStop(val) {
    setElevatorBookingStop(val);

    editWho({
      ...when,
      start_location: {
        ...when.start_location,
        vacancy_elevator_stop: val
      }
    });
  }

  function onChangeElevatorBookingStart(val) {
    setElevatorBookingStart(val);

    editWho({
      ...when,
      start_location: {
        ...when.start_location,
        vacancy_elevator_start: val
      }
    });
  }

  function onChangePossessionTime(val) {
    setPossessionTime(val);

    editWho({
      ...when,
      stop_location: {
        ...when.stop_location,
        possession_time: val
      }
    });
  }

  function onChangeElevatorBookingStartsec(val) {
    setElevatorBookingStartsec(val);

    editWho({
      ...when,
      stop_location: {
        ...when.stop_location,
        possession_elevator_start: val
      }
    });
  }

  function onChangeElevatorBookingStopsec(val) {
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
            <View style={{ flex: 1.2, marginRight: 4 }}>
              <Label numberOfLines={1} style={styles.labelMoveDate}>
                MOVE DATE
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
              </Item>
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginRight: 4 }}>
              <Label numberOfLines={1} style={styles.labelMoveDate}>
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
              </Item>
            </View>
            <View style={{ flex: 1, marginLeft: 4 }}>
              <Label numberOfLines={1} style={styles.labelsWhen}>
                {timeOfDay ? "TIME OF DAY" : null}
              </Label>

              <Dropdown
                value={timeOfDay || ""}
                fontSize={12}
                style={{
                  fontWeight:"normal",
                  fontFamily: "OpenSans-bold"
                }}
                baseColor={'#cccccc'}
                placeholderTextColor="#cccccc"
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Time Of Day"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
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
                inputContainerStyle={{ paddingLeft: 7 }}
                labelHeight={15}
                pickerStyle={{
                  borderBottomColor: "transparent",
                  paddingLeft: 8,
                  borderWidth: 0
                }}
                dropdownOffset={{ top: 0, left: 20 }}
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                onChangeText={text => onChangetimeOfDay(text)}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1, marginRight: 5 }}>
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
              <CustomInput
                activeLineWidth={0}
                baseColor={moveTypeAlert ? "#666666" : "#cccccc"}
                borderColor="#cccccc"
                borderRadius={4}
                containerStyle={{
                  marginTop: 20,
                  borderColor: "#ccc",
                  borderWidth: 1
                }}
                focusColorLabel="#666666"
                fontSizeLabel={12}
                fontSizeInput={12}
                label="TRUCK"
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                lineWidth={0}
                onChangeText={text => onChangeAlert(text)}
                inputStyle={{ height: 54, paddingRight: 10 }}
                textColor="#444444"
                styleContainer={{ height: 54 }}
                value={moveTypeAlert}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label numberOfLines={1} style={styles.labelsWhen}>
                {moveTypeAlertImportance ? "ALERT STATUS" : null}
              </Label>

              <Dropdown
                value={moveTypeAlertImportance || ""}
                fontSize={12}
                baseColor={'#cccccc'}
                style={{
                  fontWeight:"normal",
                  fontFamily: "OpenSans-bold"
                }}
                placeholderTextColor="#cccccc"
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Alert Status"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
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
                inputContainerStyle={{ paddingLeft: 7 }}
                labelHeight={15}
                pickerStyle={{
                  borderBottomColor: "transparent",
                  paddingLeft: 8,
                  borderWidth: 0
                }}
                dropdownOffset={{ top: 0, left: 20 }}
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                onChangeText={text => alertType(text)}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1 }}>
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
              <CustomInput
                activeLineWidth={0}
                baseColor={notes ? "#666666" : "#cccccc"}
                borderColor="#cccccc"
                borderRadius={4}
                containerStyle={{
                  marginTop: 20,
                  borderColor: "#ccc",
                  borderWidth: 1
                }}
                focusColorLabel="#666666"
                fontSizeLabel={12}
                fontSizeInput={12}
                label="WHEN NOTES"
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                lineWidth={0}
                onChangeText={text => onChangeNotes(text)}
                inputStyle={{ height: 100, paddingTop: 10 }}
                textColor="#444444"
                styleContainer={{ height: 100 }}
                value={notes}
                multiline
                textAlignVertical="top"
              />
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
              paddingBottom: 10,
              paddingTop: 10,
              marginBottom: 5,
              alignItems: "center"
            }}
          >
            <FontAwesome5 name="map-marker-alt" color="#666666" size={14} />
            <Text
              style={{
                paddingLeft: 10,
                fontSize: 16,
                fontFamily: "OpenSans-bold",
                fontWeight: "600",
                color: "#666666"
              }}
            >
              Start Location
            </Text>
          </View>

          <View style={{ flexDirection: "row", marginBottom: 10 }}>
            <View style={{ flex: 1, marginRight: 4 }}>
              <Label numberOfLines={1} style={styles.labelsWhen}>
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
              </Item>
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginRight: 4 }}>
              <Label numberOfLines={1} style={styles.labelsWhenTwo}>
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
              </Item>
            </View>
            <View style={{ flex: 1, marginLeft: 4 }}>
              <Label numberOfLines={1} style={styles.labelsWhenTwo}>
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
              </Item>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
              paddingBottom: 10,
              paddingTop: 10,
              marginBottom: 5,
              alignItems: "center"
            }}
          >
            {/* <Image style={{width:15,height:15}} source={require('../../images/home.png')} /> */}
            <FontAwesome5 name="map-marker-alt" color="#666666" size={14} />
            <Text
              style={{
                paddingLeft: 10,
                fontSize: 16,
                fontFamily: "OpenSans-bold",
                fontWeight: "600",
                color: "#666666"
              }}
            >
              Stop Location
            </Text>
          </View>
          <View style={{ flexDirection: "row", marginBottom: 10 }}>
            <View style={{ flex: 1, marginRight: 4 }}>
              <Label numberOfLines={1} style={styles.labelsWhenTwo}>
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
              </Item>
            </View>
            <View style={{ flex: 1, marginLeft: 4, marginRight: 4 }}>
              <Label numberOfLines={1} style={styles.labelsWhenTwo}>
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
              </Item>
            </View>
            <View style={{ flex: 1, marginLeft: 4 }}>
              <Label numberOfLines={1} style={styles.labelsWhenTwo}>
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
              </Item>
            </View>
          </View>
        </Form>
      </KeyboardAvoidingView>
    </ContainerWhenSection>
  );
}
