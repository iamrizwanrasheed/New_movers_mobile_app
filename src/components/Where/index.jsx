/* eslint-disable camelcase */
/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/no-unused-state */
import React, { useEffect, useState, useRef } from "react";
import { Button, Icon, Label, Text } from "native-base";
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
import { OutlinedTextField } from "react-native-material-textfield";

import { getCitySuggestion } from "../../api";

import CustomInput from "../CustomInput";
import LoadingDeatils from "./LoadingDetails";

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
  stateData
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

  const cityRef = useRef();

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
    cityRef.current.blur();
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
    console.log(locationTo[index]);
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
    const newWhere = {
      ...stateWhere,
      location_notes: val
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
      const locationFrom = [...stateWhere.location_from];
      locationFrom[loadingDetailsIndex] = itemLocal;
      setStateWhere({
        ...stateWhere,
        location_from: locationFrom
      });
    } else {
      const locationTo = [...stateWhere.location_to];
      locationTo[loadingDetailsIndex] = itemLocal;
      setStateWhere({
        ...stateWhere,
        location_from: locationTo
      });
    }

    setLoadingDetails(false);
    setLoadingDetailsData({});
    setLoadingDetailsIndex("");
    setLoadingDetailsType("");
    loadingDetailsFunction(setLoadingfun, stateData, itemLocal);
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

    setLoadingDetails(true);
    setLoadingDetailsData(itemLocal);
    setLoadingDetailsIndex(index);
    setLoadingDetailsType(type);
  }

  return (
    <ContainerWhereSection>
      {/* Location from */}

      <LoadingDeatils
        show={loadingDetails}
        back={back}
        loadingDetailsData={loadingDetailsData}
        done={submitLoadingDetails}
      />

      {stateWhere.location_from.length > 0 &&
        stateWhere.location_from.map((whereLocationFrom, index) => (
          <View key={whereLocationFrom.id}>
            <View style={styles.whereLocationContent}>
              <Image style={{ width: 15, height: 15 }} source={homeImage} />
              <Text style={styles.locationContent}>Location 1</Text>
            </View>

            <View style={{ flexDirection: "row" }}>
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  labelFontSize={12}
                  tintColor="#666666"
                  baseColor={
                    whereLocationFrom.start_address ? "#666666" : "#cccccc"
                  }
                  fontSize={14}
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  activeLineWidth={0}
                  lineWidth={0}
                  textColor="#444444"
                  inputContainerStyle={styles.inputContainerStyle}
                  style={{ height: 25 }}
                  label="ADDRESS"
                  onChangeText={text => startLocation(text)}
                  value={
                    !statePermissions.can_view_name_street_no
                      ? whereLocationFrom.start_address.substring(4)
                      : whereLocationFrom.start_address
                  }
                />
              </View>

              <View
                style={{
                  ...styles.contentInput,
                  flex: 1,
                  position: "relative"
                }}
              >
                <CustomInput
                  activeLineWidth={0}
                  baseColor={whereLocationFrom.city ? "#666666" : "#cccccc"}
                  borderColor="#cccccc"
                  borderRadius={4}
                  containerStyle={{
                    marginTop: 13,
                    borderColor: "#ccc",
                    borderWidth: 1
                  }}
                  focusColorLabel="#666666"
                  fontSizeLabel={12}
                  fontSizeInput={14}
                  inputContainerStyle={styles.inputContainerStyle}
                  label="CITY"
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  lineWidth={0}
                  onChangeText={text => startCity(text)}
                  onBlur={() => setStateCitiesStart([])}
                  inputStyle={{ height: 25 }}
                  textColor="#444444"
                  styleContainer={{ height: 54 }}
                  value={whereLocationFrom.city}
                />
                {/* <OutlinedTextField
                  ref={cityRef}
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  labelFontSize={12}
                  tintColor="#666666"
                  baseColor={whereLocationFrom.city ? "#666666" : "#cccccc"}
                  fontSize={14}
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  activeLineWidth={0}
                  lineWidth={0}
                  textColor="#444444"
                  inputContainerStyle={styles.inputContainerStyle}
                  style={{ height: 25 }}
                  label="CITY"
                  onChangeText={text => startCity(text)}
                  onBlur={() => setStateCitiesStart([])}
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

            <View style={{ flexDirection: "row", marginBottom: 10 }}>
              <View style={{ flex: 1, alignItems: "flex-start" }}>
                <Button
                  style={[styles.modalBtn, styles.modalBtnSecondary]}
                  onPress={() =>
                    openMap(stateWhere.location_from[0].start_address)
                  }
                  disabled={!statePermissions.can_view_name_street_no}
                >
                  <FontAwesome5
                    name="map-marker-alt"
                    color="#666666"
                    size={12}
                  />

                  <TextAddress>{` Directions`}</TextAddress>
                </Button>
              </View>
              <View style={{ flex: 1, alignItems: "flex-end" }}>
                <Button
                  style={styles.loadingButton}
                  onPress={() =>
                    loadingDetailsFunctionLocal(
                      index,
                      "start",
                      whereLocationFrom
                    )
                  }
                >
                  <FontAwesome5 name="pencil-alt" size={12} color="#4285f4" />
                  <TextAddressLink> Loading Details</TextAddressLink>
                </Button>
              </View>
            </View>
          </View>
        ))}

      {stateWhere.location_to.length > 0 &&
        stateWhere.location_to.map((whereLocationTo, index) => (
          <View key={whereLocationTo.id}>
            <View style={styles.whereLocationContent}>
              <Image style={{ width: 15, height: 15 }} source={homeImage} />
              <Text style={styles.locationContent}>
                Location
                {index + 2}
              </Text>
            </View>
            <View style={{ flexDirection: "row" }}>
              <View style={styles.contentInput}>
                <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  labelFontSize={12}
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
                  label="ADDRESS"
                  onChangeText={text => stopLocation(text, index)}
                  value={whereLocationTo.stop_address}
                />
              </View>
              <View
                style={{
                  ...styles.contentInput,
                  flex: 1,
                  position: "relative"
                }}
              >
                <CustomInput
                  activeLineWidth={0}
                  baseColor={whereLocationTo.city ? "#666666" : "#cccccc"}
                  borderColor="#cccccc"
                  borderRadius={4}
                  containerStyle={{
                    marginTop: 13,
                    borderColor: "#ccc",
                    borderWidth: 1
                  }}
                  focusColorLabel="#666666"
                  fontSizeLabel={12}
                  fontSizeInput={14}
                  inputContainerStyle={styles.inputContainerStyle}
                  label="CITY"
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  lineWidth={0}
                  onChangeText={text => stopCity(text, index)}
                  onBlur={() => {
                    setStateCitiesStop([]);
                    setStateStopIndex(-1);
                  }}
                  inputStyle={{ height: 25 }}
                  textColor="#444444"
                  styleContainer={{ height: 54 }}
                  value={whereLocationTo.city}
                />
                {/* <OutlinedTextField
                  containerStyle={{ marginTop: 20 }}
                  labelTextStyle={{
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                  labelFontSize={12}
                  tintColor="#666666"
                  baseColor={whereLocationTo.city ? "#666666" : "#cccccc"}
                  fontSize={14}
                  labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                  activeLineWidth={0}
                  lineWidth={0}
                  textColor="#444444"
                  inputContainerStyle={styles.inputContainerStyle}
                  style={{ height: 25 }}
                  label="CITY"
                  onChangeText={text => stopCity(text, index)}
                  onBlur={() => stateStopIndex([])}
                  value={whereLocationTo.city}
                  placeholderTextColor="gray"
                /> */}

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

            <View style={{ flexDirection: "row", marginBottom: 10 }}>
              <View style={{ flex: 1, alignItems: "flex-start" }}>
                <Button
                  style={[styles.modalBtn, styles.modalBtnSecondary]}
                  onPress={() => openMap(whereLocationTo.stop_address)}
                  disabled={!statePermissions.can_view_name_street_no}
                >
                  <FontAwesome5
                    name="map-marker-alt"
                    color="#666666"
                    size={12}
                  />
                  <TextAddress>{` Directions`}</TextAddress>
                </Button>
              </View>

              <View style={{ flex: 1, alignItems: "flex-end" }}>
                <Button
                  style={styles.loadingButton}
                  onPress={() =>
                    loadingDetailsFunctionLocal(index, "stop", whereLocationTo)
                  }
                >
                  <FontAwesome5 name="pencil-alt" size={12} color="#4285f4" />
                  <TextAddressLink> Loading Details</TextAddressLink>
                </Button>
              </View>
            </View>
          </View>
        ))}

      <View style={{ flexDirection: "row" }}>
        <View
          style={{
            ...styles.contentInput,
            flex: 1,
            marginRight: 5
          }}
        >
          <OutlinedTextField
            containerStyle={{ marginTop: 20 }}
            labelTextStyle={{ fontWeight: "600", fontFamily: "OpenSans-bold" }}
            labelFontSize={12}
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
            label="WHERE ALERT"
            onChangeText={text => onChangeAlert(text)}
            value={stateWhere.location_from[0].access_alert_id}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Label style={styles.alertLabel}>
            {stateWhere.access_alert_importance ? "ALERT STATUS" : null}
          </Label>

          <Dropdown
            value={stateWhere.location_from[0].access_alert_importance}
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
      <View style={{ flexDirection: "row", marginBottom: 10 }}>
        <View style={{ flex: 1 }}>
          <OutlinedTextField
            containerStyle={{ marginTop: 20 }}
            labelTextStyle={{ fontWeight: "600", fontFamily: "OpenSans-bold" }}
            labelFontSize={12}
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
            label="NOTES"
            onChangeText={text => locationNotes(text)}
            value={stateWhere.location_notes}
          />
        </View>
      </View>
      <View style={{ flexDirection: "row" }}>
        <View style={{ flex: 1, alignItems: "flex-start" }}>
          <Button
            onPress={() => addLocation()}
            style={[styles.modalBtn, styles.modalBtnSecondary]}
          >
            <Icon
              style={{
                fontSize: 15,
                marginLeft: 0,
                marginRight: 5,
                color: "black"
              }}
              type="FontAwesome5"
              name="plus"
            />
            <TextAddress>Add Stop</TextAddress>
          </Button>
        </View>
      </View>
    </ContainerWhereSection>
  );
}
