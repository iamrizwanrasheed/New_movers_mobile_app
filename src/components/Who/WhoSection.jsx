/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { AsyncStorage, KeyboardAvoidingView, View } from "react-native";
import { Form, Label } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { OutlinedTextField } from "react-native-material-textfield";

import { subsource } from "../../api";

import styles from "./stylesNative";
import { ContainerWhoSection } from "./styles";

export default function WhoSection({ who, permissions, move, editShowSave }) {
  const [stateWho, setStateWho] = useState({});
  const [statePermissions, setStatePermissions] = useState({});

  // news
  const [name, setName] = useState(who?.name || "");
  const [cellPhone, setCellPhone] = useState(who?.cell_phone || "");
  const [email, setEmail] = useState(who?.email || "");
  const [homePhone, setHomePhone] = useState(who?.home_phone || "");
  const [workPhone, setWorkPhone] = useState(who?.work_phone || "");
  const [moveType, setMoveType] = useState(who?.move_type || "");
  const [notes, setNotes] = useState(move?.who_note || "");
  const [moveTypeAlert, setMoveTypeAlert] = useState(
    who?.move_type_alert || ""
  );
  const [moveTypeAlertImportance, setMoveTypeAlertImportance] = useState(
    who?.move_type_alert_importance || ""
  );
  const [source, setSource] = useState(move.move_source_id);
  const [subSource, setSubSource] = useState(move.move_subsource_id);
  const [subSourceData, setSubSourceData] = useState([]);

  useEffect(() => {
    setStateWho(who);
    setStatePermissions(permissions);
  }, [who, permissions]);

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

    // console.log(who);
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

  async function onChangSource(val) {
    const token = await AsyncStorage.getItem("access_token");
    const company = await AsyncStorage.getItem("company");

    const response = await subsource(val, token, company);
    const subsoce = [];
    // console.log(response, "responsetest");

    response.forEach(element => {
      subsoce.push({
        value: element.description,
        label: element.description
      });

      setSubSourceData(subsoce);
      // console.log(subSourceData, "subsourecval");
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
          <View style={{ flexDirection: "row" }}>
            {stateWho?.name && statePermissions?.can_view_customer_contact ? (
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  Active
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  labelFontSize={12}
                  tintColor="#666666"
                  baseColor={name ? "#666666" : "#cccccc"}
                  fontSize={14}
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  activeLineWidth={0}
                  lineWidth={0}
                  textColor="#444444"
                  inputContainerStyle={styles.inputContainerStyle}
                  style={{ height: 25 }}
                  label="NAME"
                  value={name}
                  onChangeText={text => onChangeName(text)}
                />
              </View>
            ) : null}

            {stateWho?.home_phone &&
            statePermissions.can_view_customer_contact ? (
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  tintColor="#666666"
                  baseColor={homePhone ? "#666666" : "#cccccc"}
                  fontSize={14}
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  activeLineWidth={0}
                  lineWidth={0}
                  textColor="#444444"
                  inputContainerStyle={styles.inputContainerStyle}
                  style={{ height: 25 }}
                  label="HOME PHONE"
                  value={homePhone}
                  onChangeText={text => onChangeHomePhone(text)}
                />
              </View>
            ) : null}
          </View>

          <View style={{ flexDirection: "row" }}>
            {stateWho?.cell_phone &&
            statePermissions.can_view_customer_contact ? (
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  tintColor="#666666"
                  baseColor={cellPhone ? "#666666" : "#cccccc"}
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
                  label="PHONE"
                  value={cellPhone}
                  onChangeText={text => onChangePhone(text)}
                />
              </View>
            ) : null}

            {stateWho?.work_phone &&
            statePermissions.can_view_customer_contact ? (
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  tintColor="#666666"
                  baseColor={workPhone ? "#666666" : "#cccccc"}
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
                  label="WORK PHONE"
                  value={workPhone}
                  onChangeText={text => onChangeWorkPhone(text)}
                />
              </View>
            ) : null}
          </View>

          <View style={{ flexDirection: "row" }}>
            {stateWho.email && statePermissions.can_view_customer_contact ? (
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  tintColor="#666666"
                  baseColor={email ? "#666666" : "#cccccc"}
                  fontSize={14}
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  activeLineWidth={0}
                  lineWidth={0}
                  textColor="#444444"
                  inputContainerStyle={styles.inputContainerStyle}
                  style={{ height: 25 }}
                  label="EMAIL"
                  value={email}
                  onChangeText={text => onChangeEmail(text)}
                />
              </View>
            ) : null}
          </View>

          <View style={{ flexDirection: "row" }}>
            {stateWho?.move_type ? (
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  tintColor="#666666"
                  baseColor={moveType ? "#666666" : "#cccccc"}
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
                  label="MOVE TYPE"
                  value={moveType}
                  onChangeText={text => onChangeMoveType(text)}
                />
              </View>
            ) : null}
          </View>

          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1, marginRight: 5 }}>
              <Label style={styles.labelSubSource}>
                {source ? "SOURCE" : null}
              </Label>

              <Dropdown
                value={source}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="SOURCE"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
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
                onChangeText={text => onChangSource(text)}
              />
            </View>

            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label style={styles.labelSubSource}>
                {subSource ? "SUB SOURCE" : null}
              </Label>

              <Dropdown
                value={subSource}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="SUB SOURCE"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={subSourceData}
                inputContainerStyle={{ paddingLeft: 7 }}
                labelHeight={15}
                pickerStyle={{
                  borderBottomColor: "transparent",
                  paddingLeft: 8,
                  borderWidth: 0
                }}
                dropdownOffset={{ top: 0, left: 20 }}
                containerStyle={{
                  ...styles.inputContainerStyle,
                  paddingLeft: 5
                }}
                onChangeText={text => onChangeSubSource(text)}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row", marginTop: 6 }}>
            <View style={styles.contentInput}>
              <OutlinedTextField
                containerStyle={{ marginTop: 20 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                tintColor="#666666"
                baseColor={moveTypeAlert ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                inputContainerStyle={styles.inputContainerStyle}
                style={{ height: 25 }}
                label="WHO ALERT"
                value={moveTypeAlert}
                onChangeText={text => onChangeAlert(text)}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              {moveTypeAlertImportance !== null &&
              moveTypeAlertImportance !== "" &&
              moveTypeAlertImportance !== undefined ? (
                <Label numberOfLines={1} style={styles.labelSubSource}>
                  ALERT STATUS
                </Label>
              ) : (
                <Label numberOfLines={1} style={styles.labelSubSource} />
              )}

              <Dropdown
                value={moveTypeAlertImportance}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="ALERT STATUS"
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
                  ...styles.inputContainerStyle,
                  paddingLeft: 5
                }}
                onChangeText={text => alertType(text)}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1 }}>
              <OutlinedTextField
                containerStyle={{ marginTop: 20 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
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
                label="NOTES"
                value={notes}
                onChangeText={text => onChangeNotes(text)}
              />
            </View>
          </View>
        </Form>
      </KeyboardAvoidingView>

      {/* {stateWho &&
      stateWho.name &&
      statePermissions.can_view_customer_contact ? (
        <ContentWhoValues isFirst>
          <Label>Customer</Label>
          <Values>{stateWho.name}</Values>
        </ContentWhoValues>
      ) : null}

      {stateWho &&
      stateWho.home_phone &&
      statePermissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Home Phone</Label>
          <Values>{stateWho.home_phone}</Values>
        </ContentWhoValues>
      ) : null}

      {stateWho &&
      stateWho.cell_phone &&
      statePermissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Cell Phone</Label>
          <Values>{stateWho.cell_phone}</Values>
        </ContentWhoValues>
      ) : null}

      {stateWho &&
      stateWho.work_phone &&
      statePermissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Work Phone</Label>
          <Values>{stateWho.work_phone}</Values>
        </ContentWhoValues>
      ) : null}

      {stateWho &&
      stateWho.email &&
      statePermissions.can_view_customer_contact ? (
        <ContentWhoValues>
          <Label>Email</Label>
          <Values>{stateWho.email}</Values>
        </ContentWhoValues>
      ) : null}

      {stateWho && stateWho.move_type ? (
        <ContentWhoValues>
          <Label>Move Type</Label>
          <Values>{stateWho.move_type}</Values>
        </ContentWhoValues>
      ) : null} */}
    </ContainerWhoSection>
  );
}
