/* eslint-disable camelcase */
import React, { useState, useLayoutEffect, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { KeyboardAvoidingView, View } from "react-native";

import { Dropdown } from "react-native-material-dropdown";
// import { Dropdown } from 'react-native-element-dropdown';
import DropdownField from "../Dropdown"

import { Form, Label } from "native-base";
import {
  TextField,
  FilledTextField,
  OutlinedTextField,
} from 'rn-material-ui-textfield';
import CustomInput from "../CustomInput";

import { subsource } from "../../api";

import ContainerWhoSection from "./styles";
import styles from "./stylesNative";
import { Colors } from "../../constants/colors";

export default function WhoSection({ who, permissions, move, editShowSave }) {
  const [stateWho, setStateWho] = useState({});
  const [statePermissions, setStatePermissions] = useState({});

  // news
  const [name, setName] = useState(who?.name || "");
  const [cellPhone, setCellPhone] = useState(who?.cell_phone || "");
  const [email, setEmail] = useState(who?.email || "");
  const [homePhone, setHomePhone] = useState(who?.home_phone || "");
  const [workPhone, setWorkPhone] = useState(who?.work_phone || "");
  // const [moveType, setMoveType] = useState(who?.move_type || "");
  const [notes, setNotes] = useState("");
  const [moveTypeAlert, setMoveTypeAlert] = useState(
    who?.move_type_alert || ""
  );
  const [moveTypeAlertImportance, setMoveTypeAlertImportance] = useState(
    who?.move_type_alert_importance || ""
  );
  const [source, setSource] = useState("");
  const [subSource, setSubSource] = useState("");
  const [subSourceData, setSubSourceData] = useState([]);

  useLayoutEffect(() => {
    setStateWho(who);
    setStatePermissions(permissions);
    setName(who?.name || "");
    setCellPhone(who?.cell_phone || "");
    setEmail(who?.email || "");
    setHomePhone(who?.home_phone || "");
    setWorkPhone(who?.work_phone || "");
    // setMoveType(who?.move_type || "");

  }, [who, permissions]);
  useEffect(() => {
    if(move?.who_note !== "undefined" && move?.who_note !== undefined && move?.who_note !== null )
    {
      setNotes(move?.who_note );
    }
    if(move?.move_source_id !== "undefined" && move?.move_source_id !== undefined && move?.move_source_id !==null )
    {
      setSource(move?.move_source_id );
    }
    if(move?.move_subsource_id !== "undefined" && move?.move_subsource_id !== undefined && move?.move_subsource_id !==null )
    {
      setSubSource(move?.move_subsource_id );
    }
  },[move])

  useLayoutEffect(() => {
    // return () => {
    //       setName('');
    //       setCellPhone('');
    //       setEmail('');
    //       setMoveType('');
    //       setNotes('');
    //       setMoveTypeAlert('');
    //       setSource('');
    //       setSubSource('');
    //       }
  }, []);

  function editWho(item) {
    editShowSave("who", true, item);
  }
  // function SumbitWho(data){
  //   set_disableInput(!disableInput);
  //   // set_pickerInput(!pickerInput);
  //   submitData(data);
  // }

  function onChangeName(val) {
    setName(val);
    editWho({ ...who, name: val });
  }

  function onChangePhone(val) {
    setCellPhone(val);
    editWho({ ...who, cell_phone: val });
  }

  function onChangeHomePhone(val) {
    setHomePhone(val);
    editWho({ ...who, home_phone: val });
  }

  function onChangeWorkPhone(val) {
    setWorkPhone(val);
    editWho({ ...who, home_phone: val });
  }

  function onChangeEmail(val) {
    setEmail(val);
    editWho({ ...who, email: val });
  }

  function onChangeMoveType(val) {
    setMoveType(val);
    editWho({ ...who, move_type: val });
  }

  function onChangeNotes(val) {
    setNotes(val);
    editWho({ ...who, notes: val });
  }

  function onChangeAlert(val) {
    setMoveTypeAlert(val);
    editWho({ ...who, move_type_alert: val });
  }

  function alertType(val) {
    setMoveTypeAlertImportance(val);
    editWho({ ...who, move_type_alert_importance: val });
  }

  async function onChangeSource(val) {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await subsource(val, token, company);
    const subsoce = [];

    response.forEach(element => {
      subsoce.push({
        value: element.description,
        label: element.description
      });

      setSubSourceData(subsoce);
    });

    setSource(val);
    setSubSource("");
    editWho({ ...who, source: val });
  }

  function onChangeSubSource(val) {
    setSubSource(val);
    editWho({ ...who, Subsource: val });
  }

  return (
    <ContainerWhoSection>
      <KeyboardAvoidingView behavior="padding">
        <Form style={styles.form}>
          <View  style={styles.formRow}>
            {stateWho?.name && statePermissions?.can_view_customer_contact ? (
              <OutlinedTextField
                label="Name"
                keyboardType="default"
                onSubmitEditing={this.onSubmit}
                textColor={Colors.formtext}
                tintColor={Colors.formhighlight}
                baseColor={Colors.formoutline}
                onChangeText={text => onChangeName(text)}
                value={name}
                containerStyle={{flex: 1}}
              />
            ) : null}

            {stateWho?.home_phone &&
            statePermissions.can_view_customer_contact ? (
              <View>
                <OutlinedTextField
                  label="Home Phone"
                  keyboardType="phone-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeHomePhone(text)}
                  value={homePhone}
                />
              </View>
            ) : null}
          </View>

          <View style={{ flexDirection: "row" }}>
            {stateWho?.cell_phone &&
            statePermissions.can_view_customer_contact ? (
              <View style={styles.formRow}>
                <OutlinedTextField
                  label="Phone"
                  keyboardType="phone-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeWorkPhone(text)}
                  value={Cellphone}
                  containerStyle={{flex: 1}}
                />
                
              </View>
            ) : null}

            {stateWho?.work_phone &&
            statePermissions.can_view_customer_contact ? (
              <View style={styles.formRow}>
                <OutlinedTextField
                  label="Work Phone"
                  keyboardType="phone-pad"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeWorkPhone(text)}
                  value={workPhone}
                  containerStyle={{flex: 1}}
                />
              </View>
            ) : null}
          </View>

          <View>
            {stateWho.email && statePermissions.can_view_customer_contact ? (
              <View style={styles.formRow}>
                <OutlinedTextField
                    label="Email"
                    keyboardType="email-address"
                    onSubmitEditing={this.onSubmit}
                    textColor={Colors.formtext}
                    tintColor={Colors.formhighlight}
                    baseColor={Colors.formoutline}
                    onChangeText={text => onChangeEmail(text)}
                    value={email}
                    containerStyle={{flex: 1}}
                  />
                {/*<CustomInput
                  activeLineWidth={0}
                  baseColor={name ? Colors.blue6 : Colors.blue3}
                  borderColor={Colors.blue3}
                  borderRadius={4}
                  containerStyle={{
                    marginTop: 20,
                    marginBottom: 10,
                    borderColor: Colors.blue3,
                    borderWidth: 1
                  }}
                  focusColorLabel= {Colors.blue5}
                  fontSizeLabel={12}
                  fontSizeInput={16}
                  inputContainerStyle={styles.inputContainerStyle}
                  label="EMAIL"
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  lineWidth={0}
                  onChangeText={text => onChangeEmail(text)}
                  inputStyle={{ height: 56 }}
                  textColor= {Colors.blue6}
                  styleContainer={{ height: 56 }}
                  value={email}
                />*/}
              </View>
            ) : null}
          </View>

          <View style={styles.formRow}>
            <View style={{ flex: 1, marginRight: 4 }}>
              <DropdownField
                label="Source"
                data={[
                  {
                    value: "Referrals",
                    label: "Referrals"
                  },
                  {
                    value: "Paid Ads",
                    label: "Paid Ads"
                  },
                  {
                    value: "Organic Search",
                    label: "Organic Search"
                  },
                  {
                    value: "Advertising",
                    label: "Advertising"
                  },
                  {
                    value: "Social Media",
                    label: "Social Media"
                  },
                  {
                    value: "Directories",
                    label: "Directories"
                  },
                  {
                    value: "Paid Leads",
                    label: "Paid Leads"
                  },
                  {
                    value: "Repeat Customer",
                    label: "Repeat Customer"
                  }
                ]}
                action={text => onChangeSource(text)}
              />
            </View>

            <View style={{ flex: 1, marginLeft: 4 }}>
              <DropdownField
                label="Subsource"
                value={subSource || ""}
                data={subSourceData}
                action={text => onChangeSubSource(text)}
              />
            </View>
          </View>

          <View
            style={styles.formRow}
          >
            <View style={{flex: 1, marginRight: 4}}>
              {/* <Label style={styles.labelSubSource}>
                {moveTypeAlert ? "WHO ALERT" : null}
              </Label>
              <OutlinedTextField
                tintColor="#666666"
                baseColor={moveTypeAlert ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                inputContainerStyle={styles.inputContainerStyle}
                style={{ height: 25 }}
                placeholder="Who Alert"
                value={moveTypeAlert}
                onChangeText={text => onChangeAlert(text)}
              /> */}

              <OutlinedTextField
                label="Who Alert"
                keyboardType="default"
                onSubmitEditing={this.onSubmit}
                textColor={Colors.formtext}
                tintColor={Colors.formhighlight}
                baseColor={Colors.formoutline}
                onChangeText={text => onChangeAlert(text)}
                value={moveTypeAlert}
              />
              {/*<CustomInput
                activeLineWidth={0}
                baseColor={notes ? "#666666" : "#cccccc"}
                borderColor="#cccccc"
                borderRadius={4}
                containerStyle={{
                  marginTop: 20,
                  marginBottom: 10,
                  borderColor: "#ccc",
                  borderWidth: 1
                }}
                focusColorLabel="#666666"
                fontSizeLabel={12}
                fontSizeInput={12}
                inputContainerStyle={styles.inputContainerStyle}
                label="WHO ALERT"
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                lineWidth={0}
                onChangeText={text => onChangeAlert(text)}
                // onBlur={() => {
                //   setStateCitiesStop([]);
                //   setStateStopIndex(-1);
                // }}
                inputStyle={{ height: 54 }}
                textColor="#444444"
                styleContainer={{ height: 54 }}
                value={moveTypeAlert}
              />*/}
            </View>

            <View style={{ flex: 1, marginLeft: 4 }}>
              {/*{moveTypeAlertImportance !== null &&
              moveTypeAlertImportance !== "" &&
              moveTypeAlertImportance !== undefined ? (
                <Label numberOfLines={1} style={styles.labelSubSource}>
                  ALERT STATUS
                </Label>
              ) : (
                <Label numberOfLines={1} style={styles.labelSubSource} />
              )}*/}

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
            <View style={{ flex: 1 }}>
              {/* <Label style={styles.labelSubSource}>
                {notes ? "NOTES" : null}
              </Label> */}
              {/* <OutlinedTextField
                labelFontSize={12}
                tintColor="#666666"
                baseColor={notes ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 20, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                multiline
                inputContainerStyle={{
                  ...styles.inputContainerStyle,
                  height: 100
                }}
                style={{ height: 100 }}
                placeholder="Notes"
                value={notes}
                onChangeText={text => onChangeNotes(text)}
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
                inputContainerStyle={styles.inputContainerStyle}
                label="NOTES"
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
        </Form>
      </KeyboardAvoidingView>
    </ContainerWhoSection>
  );
}
