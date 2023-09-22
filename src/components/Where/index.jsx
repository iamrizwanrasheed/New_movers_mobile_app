/* eslint-disable camelcase */
/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/no-unused-state */
import React, { useEffect, useState } from "react";
import { Button, Label, Text } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { FontAwesome5 } from "@expo/vector-icons";
import {
  Image,
  Linking,
  Platform,
  TouchableOpacity,
  View
  // TextInput
} from "react-native";
import {
  TextField,
  FilledTextField,
  OutlinedTextField
} from "rn-material-ui-textfield";
import DropdownField from "../Dropdown";
// import MultiSelectField from "../MultiSelect";
// import Btn from "../Button";
import { Colors } from "../../constants/colors";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { getCitySuggestion } from "../../api";

import CustomInput from "../CustomInput";
import LoadingDetails from "./LoadingDetails";

import styles from "./stylesNatives";
import { ContainerWhereSection, TextAddress, TextAddressLink } from "./styles";

const homeImage = require("../../images/home.png");

let count = 1;
export default function WhereSection({
  where,
  permissions,
  editShowSave,
  loadingDetailsFunction,
  setLoadingfun,
  stateData,
  setStateDatafun
}) {
  const [stateWhere, setStateWhere] = useState(where);
  const [statePermissions, setStatePermissions] = useState(permissions);
  const [stateCitiesStart, setStateCitiesStart] = useState([]);
  const [stateCitiesStop, setStateCitiesStop] = useState([]);
  const [stateStopIndex, setStateStopIndex] = useState(-1);
  // const [stateModalLocation, setStateModalLocation] = useState(false);
  // const [stateModalLocationTo, setStateModalLocationTo] = useState(false);
  // const [stateIndexOpen, setStateIndexOpen] = useState(-1);
  // const [stateIndexOpenTo, setStateIndexOpenTo] = useState(-1);
  // const [startingLocation, setStartingLocation] = useState("");
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [loadingDetailsData, setLoadingDetailsData] = useState({});
  const [loadingDetailsIndex, setLoadingDetailsIndex] = useState("");
  const [loadingDetailsType, setLoadingDetailsType] = useState("");
  // const [moveTypeAlert, setMoveTypeAlert] = useState("");
  // const [moveType, setMoveType] = useState("");
  // const [disableInput, setDisableInput] = useState(false);

  useEffect(() => {
    setStateWhere(where);
    setStatePermissions(permissions);
    setLoadingDetailsData(where?.loading_detail || {});
  }, [where, permissions]);

  function addLocation() {
    const id = `new_${count}`;
    count += 1;
    setStateWhere({
      ...stateWhere,
      location_to: { id, stop_address: "" }
    });
  }

  //         Linking.openURL(
  //           `https://www.google.com/maps/dir/?api=1&destination=${stateWhere.location_from[0].start_address}&travelmode=driving`
  //         );

  function openMap(fullAddress) {
    const url = Platform.select({
      ios: `maps:0,0?q=${fullAddress}`,
      android: `geo:0,0?q=${fullAddress}`
    });

    Linking.openURL(url);
  }

  function back() {
    setLoadingDetails(false);
  }

  function editWhere(item) {
    editShowSave("where", true, item);
  }

  function startLocation(val) {
    const locationFrom = [...stateWhere.location_from];
    locationFrom[0].start_address = val;
    const newWhere = {
      ...stateWhere,
      location_from: locationFrom
    };
    setStateWhere(newWhere);

    editWhere(newWhere);
  }

  function startCity(val) {
    const cities = getCitySuggestion(val);
    setStateCitiesStart(cities);

    const locationFrom = [...stateWhere.location_from];
    locationFrom[0].city = val;
    const newWhere = {
      ...stateWhere,
      location_from: locationFrom
    };
    setStateWhere(newWhere);

    editWhere(newWhere);
  }

  function changeStartCity(val) {
    // cityRef.current.blur();
    const locationFrom = [...stateWhere.location_from];
    locationFrom[0].city = val;
    const newWhere = {
      ...stateWhere,
      location_from: locationFrom
    };

    setStateWhere(newWhere);

    editWhere(newWhere);
    setStateCitiesStart([]);
  }

  function stopLocation(val, index) {
    const locationTo = [...stateWhere.location_to];
    locationTo[index].stop_address = val;
    const newWhere = {
      ...stateWhere,
      location_to: locationTo
    };
    setStateWhere(newWhere);

    editWhere(newWhere);
  }

  function stopCity(val, index) {
    const cities = getCitySuggestion(val);
    setStateCitiesStop(cities);
    setStateStopIndex(index);

    const locationTo = [...stateWhere.location_to];
    locationTo[index].city = val;
    const newWhere = {
      ...stateWhere,
      location_to: locationTo
    };
    setStateWhere(newWhere);

    editWhere(newWhere);
  }

  function changeStopCity(val, index) {
    const locationTo = [...stateWhere.location_to];
    locationTo[index].city = val;
    const newWhere = {
      ...stateWhere,
      location_to: locationTo
    };
    setStateWhere(newWhere);

    editWhere(newWhere);
    setStateCitiesStop([]);
    setStateStopIndex(-1);
  }

  function locationNotes(val) {
    let locationNotes = [...stateWhere.location_notes];
    locationNotes = val;

    const newWhere = {
      ...stateWhere,
      location_notes: locationNotes
    };

    setStateWhere(newWhere);
    editWhere(newWhere);
  }

  function onChangeAlert(val) {
    const locationFrom = [...stateWhere.location_from];
    locationFrom[0].access_alert_id = val;
    const newWhere = {
      ...stateWhere,
      location_from: locationFrom
    };
    setStateWhere(newWhere);

    editWhere(newWhere);
  }

  function submitLoadingDetails(item) {
    const itemLocal = { ...item };

    if (itemLocal.wheelchair_access === true) {
      itemLocal.wheelchair_access = 1;
    } else {
      itemLocal.wheelchair_access = 0;
    }
    if (itemLocal.elevator === true) {
      itemLocal.elevator = 1;
    } else {
      itemLocal.elevator = 0;
    }

    if (loadingDetailsType === "start") {
      var locationFrom = [...stateWhere.location_from];
      locationFrom[loadingDetailsIndex] = itemLocal;
      setStateWhere({
        ...stateWhere,
        location_from: locationFrom
      });
    } else {
      var locationTo = [...stateWhere.location_to];
      locationTo[loadingDetailsIndex] = itemLocal;
      setStateWhere({
        ...stateWhere,
        location_from: locationTo
      });
    }

    setTimeout(() => {
      setLoadingDetails(false);
      setLoadingDetailsData({});
      setLoadingDetailsIndex("");
      setLoadingDetailsType("");
      loadingDetailsFunction(
        setLoadingfun,
        stateData,
        itemLocal,
        setStateDatafun
      );
    }, 300);
  }

  function alertType(val) {
    const locationFrom = [...stateWhere.location_from];
    locationFrom[0].access_alert_importance = val;

    const newWhere = {
      ...stateWhere,
      location_from: locationFrom
    };
    setStateWhere(newWhere);

    editWhere(newWhere);
  }

  function loadingDetailsFunctionLocal(index, type, item) {
    const itemLocal = { ...item };
    if (itemLocal.wheelchair_access === 1) {
      itemLocal.wheelchair_access = true;
    } else {
      itemLocal.wheelchair_access = false;
    }

    if (itemLocal.elevator === 1) {
      itemLocal.elevator = true;
    } else {
      itemLocal.elevator = false;
    }

    setLoadingDetailsData(itemLocal);
    setLoadingDetailsIndex(index);
    setLoadingDetailsType(type);
    setTimeout(() => {
      setLoadingDetails(true);
    }, 300);
  }

  return (
    <ContainerWhereSection>
      {/* Location from */}

      <LoadingDetails
        show={loadingDetails}
        back={back}
        loadingDetailsData={loadingDetailsData}
        done={submitLoadingDetails}
      />
      {stateWhere?.location_from.length > 0 &&
        stateWhere?.location_from.map((whereLocationFrom, index) => (
          <View key={whereLocationFrom.id}>
            <View style={styles.whereLocationContent}>
              <MaterialCommunityIcons
                name={"map-marker"}
                size={24}
                color={Colors.blue4}
              />
              <Text style={styles.locationContent}>Location 1</Text>
            </View>
            <View style={styles.formRow}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <OutlinedTextField
                  label="Address"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => startLocation(text)}
                  value={whereLocationFrom.start_address}
                />
              </View>
              <View style={{ flex: 1, marginLeft: 6 }}>
                <OutlinedTextField
                  label="City"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => startLocation(text)}
                  value={whereLocationFrom.start_address}
                />
              </View>
            </View>
          </View>
        ))}

      {stateWhere?.location_from.length > 0 &&
        stateWhere?.location_from.map((whereLocationFrom, index) => (
          <View key={whereLocationFrom.id}>
            {/*<View style={styles.whereLocationContent}>
              <Image style={{ width: 15, height: 15 }} source={homeImage} />
              <Text style={styles.locationContent}>Location 1</Text>
            </View>*/}

            <View style={{ flexDirection: "row" }}>
              {/* <View style={{ flex: 2, marginRight: 4 }}>
                <CustomInput
                  activeLineWidth={0}
                  baseColor={
                    whereLocationFrom.start_address ? "#666666" : "#cccccc"
                  }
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
                  label="ADDRESS"
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  lineWidth={0}
                  onChangeText={text => startLocation(text)}
                  inputStyle={{ height: 54 }}
                  textColor="#444444"
                  styleContainer={{ height: 54 }}
                  value={whereLocationFrom.start_address}
                />
              </View> */}

               <View
                style={{
                  flex: 1,
                  marginLeft: 4
                }}
              >
                {/* <CustomInput
                  activeLineWidth={0}
                  baseColor={whereLocationFrom.city ? "#666666" : "#cccccc"}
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
                  label="CITY"
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  lineWidth={0}
                  onChangeText={text => startCity(text)}
                  inputStyle={{ height: 54 }}
                  textColor="#444444"
                  styleContainer={{ height: 54 }}
                  value={whereLocationFrom.city}
                /> */}

                {/* stateCitiesStop stateStopIndex */}
                {stateCitiesStart && stateCitiesStart.length > 0 ? (
                  <View
                    style={{
                      position: "absolute",
                      top: 75,
                      backgroundColor: "#fff",
                      // maxHeight: 100,
                      zIndex: 20,
                      borderRadius: 8
                    }}
                  >
                    {stateCitiesStart.map(city => (
                      <TouchableOpacity
                        key={city.extra_data.city}
                        onPress={() => changeStartCity(city.extra_data.city)}
                      >
                        <Text
                          style={{
                            padding: 5,
                            paddingTop: 2.5,
                            color: "#666"
                          }}
                        >
                          {city.extra_data.city}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                ) : null}
                {/* stateCities */}
              </View>
            </View>

            <View style={{ flexDirection: "row", marginBottom: 24, justifyContent: "flex-start"}}>
              <Button
                style={[styles.modalBtn, styles.modalBtnSecondary]}
                onPress={() =>
                  openMap(stateWhere.location_from[0].start_address)
                }
                disabled={!statePermissions.can_view_name_street_no}
              >
                <FontAwesome5
                  name="directions"
                  color={Colors.blue5}
                  size={16}
                />
                <Text style={[styles.modalBtnText, styles.modalBtnTextSecondary]}>
                  Directions
                </Text>

                {/*<TextAddress>{` Directions`}</TextAddress>*/}
              </Button>

              <Button
                style={[styles.modalBtn, styles.modalBtnTertiary]}
                onPress={() =>
                  loadingDetailsFunctionLocal(
                    index,
                    "start",
                    whereLocationFrom
                  )
                }
              >
                <FontAwesome5 
                  name="clipboard-list"
                  color={Colors.blue4}
                  size={16} />
                <Text style={[styles.modalBtnText, styles.modalBtnTextTertiary]}>Loading Details</Text>
              </Button>
            </View>
          </View>
        ))}

      {stateWhere?.location_to?.length > 0 &&
        stateWhere?.location_to?.map((whereLocationTo, index) => (
          <View key={whereLocationTo.id}>

            {/*<View style={styles.whereLocationContent}>
              <MaterialCommunityIcons
                name={"map-marker"}
                size={24}
                color={Colors.blue4}
              />
              <Text style={styles.locationContent}>Location 1</Text>
            </View>*/}

            <View style={[styles.whereLocationContent, {marginTop: 8}]}>
              <MaterialCommunityIcons
                name={"map-marker"}
                size={24}
                color={Colors.blue4}
              />
              <Text style={styles.locationContent}>
                {`Location ${index + 2}`}
              </Text>
            </View>
            <View style={{ flexDirection: "row", marginBottom: 15 }}>
              <View style={{ flex: 1, marginRight: 6 }}>
                {/* <Label style={styles.alertLabel}>
                  {whereLocationTo.stop_address ? "ADDRESS" : null}
                </Label>
                <OutlinedTextField
                  tintColor="#666666"
                  baseColor={
                    whereLocationTo.stop_address ? "#666666" : "#cccccc"
                  }
                  fontSize={14}
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  activeLineWidth={0}
                  lineWidth={0}
                  textColor="#444444"
                  inputContainerStyle={styles.inputContainerStyle}
                  style={{ height: 25 }}
                  placeholder="Address"
                  onChangeText={text => stopLocation(text, index)}
                  value={whereLocationTo.stop_address}
                /> */}
                <OutlinedTextField
                  label="Address"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => stopLocation(text, index)}
                  value={whereLocationTo.stop_address}
                />
              </View>
              <View
                style={{
                  marginLeft: 6,
                  flex: 1
                }}
              >
                <OutlinedTextField
                  label="City"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => stopCity(text, index)}
                  value={whereLocationTo.city}
                />

                {stateCitiesStop &&
                stateStopIndex === index &&
                stateCitiesStop.length > 0 ? (
                  <View
                    style={{
                      position: "absolute",
                      top: 75,
                      backgroundColor: "#fff",
                      // maxHeight: 100,
                      zIndex: 20,
                      borderRadius: 8
                    }}
                  >
                    {stateCitiesStop.map(city => (
                      <TouchableOpacity
                        key={city.extra_data.city}
                        onPress={() =>
                          changeStopCity(city.extra_data.city, index)
                        }
                      >
                        <Text
                          style={{
                            padding: 5,
                            paddingTop: 2.5,
                            color: "#666"
                          }}
                        >
                          {city.extra_data.city}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                ) : null}
              </View>
            </View>

            <View style={{ flexDirection: "row", marginBottom: 24, justifyContent: "flex-start"}}>
                <Button
                  style={[styles.modalBtn, styles.modalBtnSecondary]}
                  onPress={() => openMap(whereLocationTo.stop_address)}
                  disabled={!statePermissions.can_view_name_street_no}
                >
                  <FontAwesome5
                  name="directions"
                  color={Colors.blue5}
                  size={16}
                />
                <Text style={[styles.modalBtnText, styles.modalBtnTextSecondary]}>
                  Directions
                </Text>
                </Button>
                <Button
                  style={[styles.modalBtn, styles.modalBtnTertiary]}
                  onPress={() =>
                    loadingDetailsFunctionLocal(index, "stop", whereLocationTo)
                  }
                >
                  <FontAwesome5 
                  name="clipboard-list"
                  color={Colors.blue4}
                  size={16} />
                <Text style={[styles.modalBtnText, styles.modalBtnTextTertiary]}>Loading Details</Text>
                </Button>
            </View>
          </View>
        ))}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 15
        }}
      >
        <View
          style={{
            flex: 1,
            marginRight: 6
          }}
        >
          {/* <Label style={styles.alertLabel}>
            {stateWhere.location_from[0].access_alert_id ? "WHERE ALERT" : null}
          </Label> */}
          {/* <OutlinedTextField
            tintColor="#666666"
            baseColor={
              stateWhere.location_from[0].access_alert_id
                ? "#666666"
                : "#cccccc"
            }
            fontSize={14}
            labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
            activeLineWidth={0}
            lineWidth={0}
            textColor="#444444"
            inputContainerStyle={styles.inputContainerStyle}
            style={{ height: 25 }}
            placeholder="Where Alert"
            onChangeText={text => onChangeAlert(text)}
            value={stateWhere.location_from[0].access_alert_id}
          /> */}
          <OutlinedTextField
                  label="Where Alert"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => onChangeAlert(text)}
                  value={stateWhere?.location_from?.[0]?.access_alert_id}
                />
        </View>
        
        <View style={{ flex: 1, marginLeft: 6 }}>
          {/* <Label style={styles.alertLabel}>
            {stateWhere.location_from[0].access_alert_importance
              ? "ALERT STATUS"
              : null}
          </Label> */}

          <DropdownField
                label="Alert Status"
                value={stateWhere?.location_from?.[0]?.access_alert_importance || ""}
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
      
      <View style={{ flexDirection: "row", marginBottom: 10, marginTop: 15 }}>
        <View style={{ flex: 1 }}>
          {/* <Label style={styles.alertLabel}>
            {stateWhere.location_notes ? "NOTES" : null}
          </Label>
          <OutlinedTextField
            tintColor="#666666"
            baseColor={stateWhere.location_notes ? "#666666" : "#cccccc"}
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
            onChangeText={text => locationNotes(text)}
            value={stateWhere.location_notes}
          /> */}
          <OutlinedTextField
                  label="Notes"
                  keyboardType="default"
                  onSubmitEditing={this.onSubmit}
                  textColor={Colors.formtext}
                  tintColor={Colors.formhighlight}
                  baseColor={Colors.formoutline}
                  onChangeText={text => locationNotes(text)}
                  value={stateWhere?.location_notes}
                />
        </View>
      </View>
      {/*DO NOT DELETE. NEED TO UNCOMMENT AND FIX IN FUTURE*/}
      {/*<View style={{ flexDirection: "row", marginBottom: 20}}>
        <View style={{ flex: 1, alignItems: "flex-start" }}>
          <Button
            onPress={() => addLocation()}
            style= {styles.modalBtn}
          >
            <FontAwesome5
              name="map-marker"
              color={Colors.white}
              size={16}
            />
            <Text style={styles.modalBtnText}>
              Add Location
            </Text>
          </Button>
        </View>
      </View>*/}
    </ContainerWhereSection>
  );
}
