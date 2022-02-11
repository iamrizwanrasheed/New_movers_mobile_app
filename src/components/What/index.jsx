// /* eslint-disable camelcase */
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import Modal from "react-native-modal";

import { Form, Label, Button } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { MaterialIcons } from "@expo/vector-icons";

import AddRoomDetails from "./AddRoom";
import CustomInput from "../CustomInput";
// import OpenCamera from "../OpenCamera";
import RoomList from "./RoomList";

import styles from "./stylesNative";
import {
  ContainerWhatSection,
  // ContentValuesWhatSection,
  TextAddress
  // TagValue
} from "./styles";
import AddPhoto from "./Photos";

export default function WhatSection({
  // money,
  what,
  who,
  whatRoomslist,
  allRoomsList,
  updateRoomData,
  deleteRoomData,
  // loadingDetailsFunction,
  stateData,
  setLoadingfun,
  editShowSave,
  // setStateDatafun,
  whatRoomsDetails,
  onChangeTextHandler,
  actionsProps,
  timeout,
  set_timeout,
  specialCargosList
}) {
  // console.log(what,'what');
  const [stateWhat, setStateWhat] = useState({});
  // const [activeAlertBox, setActiveAlertBox] = useState(1);
  // const [pickerInput, setPickerInput] = useState(false);
  const [showAddRooms, setShowAddRooms] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [moveTypeAlert, setMoveTypeAlert] = useState(what.cargo_alert_id);
  const [moveTypeInfo, setMoveTypeInfo] = useState(what.cargo_alert_importance);
  const [moveType, setMoveType] = useState(who.move_type); // what.cargo_type
  const [moveSize, setMoveSize] = useState(what.descriptor);
  const [moveVolume, setMoveVolume] = useState(what.cargo_cubic);
  const [moveWeight, setMoveWeight] = useState(what.cargo_weight);
  const [specialCargo, setSpecialCargo] = useState([]);
  const [whatNotes, setWhatNotes] = useState(what.cargo_note);
  // const [disableInput, setDisableInput] = useState(false);
  const [roomList, setRoomList] = useState(
    // setRoomList
    allRoomsList.length > 0 ? allRoomsList : []
  );
  const [selectedRoomList, setSelectedRoomList] = useState(
    whatRoomslist.length > 0 ? whatRoomslist : []
  );

  const [specialCargoSelected, setSpecialCargoSelected] = useState([]);

  useEffect(() => {
    const {
      cargo_alert_id,
      cargo_alert_importance,
      cargo_type,
      descriptor,
      cargo_cubic,
      cargo_weight,
      cargo_note
    } = what;

    setStateWhat(what);
    setMoveTypeAlert(cargo_alert_id);
    setMoveTypeInfo(cargo_alert_importance);
    setMoveType(cargo_type);
    setMoveSize(descriptor);
    setMoveVolume(cargo_cubic);
    setMoveWeight(cargo_weight);
    setWhatNotes(cargo_note);

    setMoveTypeAlert(what.cargo_alert_id);
    setMoveTypeInfo(what.cargo_alert_importance);
    setMoveType(who.move_type); // what.cargo_type
    setMoveSize(what.descriptor);
    setMoveVolume(what.cargo_cubic);
    setMoveWeight(what.cargo_weight);
    setWhatNotes(what.cargo_note);
    setSelectedRoomList(whatRoomslist);
    setRoomList(allRoomsList);
    // setrooms();
  }, [what, who, whatRoomslist, allRoomsList]);
  useEffect(() => {
    const { special_cargo } = what;
    const selectedSpecialCargo = [];
    let special_cargo_list = special_cargo||"";

    try {
      if (typeof special_cargo === "string" && special_cargo.includes("[")) {
        special_cargo_list = JSON.parse(special_cargo);
      }
    } catch (err) {}
    if (typeof special_cargo_list === "object") {
      special_cargo_list.forEach(cargo => {
        const item = specialCargosList.find(item => item.label === cargo);
        if (item) selectedSpecialCargo.push(item);
      });
    }
    setSpecialCargo(selectedSpecialCargo);
  }, [what, specialCargosList]);
  const all_cargo_descriptors = [];

  stateData.cargo_descriptors.forEach(element => {
    all_cargo_descriptors.push({
      value: element.description,
      label: element.description
    });
  });

  const items = [
    { id: "piano", value: "piano" },
    { id: "Grand Piano ", value: "Grand Piano " },
    { id: "Hot Tub", value: "Hot Tub" },
    { id: "Gun Safe ", value: "Gun Safe " },
    { id: "Coolers", value: "Coolers" },
    { id: "FIne Furniture", value: "FIne Furniture" },
    { id: "plants", value: "plants" },
    { id: "pets", value: "pets" },
    { id: "vehicles", value: "vehicles" },
    { id: "pool Table", value: "pool Table" }
  ];
  // async function setrooms()
  // {
  //   const token = await AsyncStorage.getItem("access_token");
  //   RoomDetails(token).then((responseJson) => {
  //     console.log(responseJson.data,'HIroomstest');
  //     setRoomList(responseJson.data);
  //     setTimeout(() => {
  //       responseJson.data.forEach((element,index) => {
  //         if(whatRoomslist[element.id])
  //         {
  //           console.log(whatRoomslist[element.id][0].quantity,'testcount')
  //           element.alreadySelected=true;
  //           element.count=whatRoomslist[element.id][0].quantity;
  //          selectedRoomList.push(whatRoomslist[element.id]);
  //           setSelectedRoomListselectedRoomList);
  //           setRoomList(responseJson.data);
  //         }
  //         else{
  //           element.alreadySelected=false;
  //           element.count=0
  //           setRoomList(responseJson.data);
  //         }
  //     });
  //     }, 300);

  //     });

  // }

  function editWhat(item) {
    // set_disableInput(true);
    editShowSave("what", true, item);
  }
  // function Sumbitwhat(data){
  //   set_disableInput(!disableInput);
  //   submitWhatData(data);
  // }

  function selectMoveType(val) {
    const newWhat = { ...stateWhat, cargo_type: val };
    setMoveType(val);
    setStateWhat(newWhat);
    // what.cargo_type = val;
    editWhat(newWhat);
  }

  function selectMovesize(val) {
    const newWhat = { ...stateWhat, descriptor: val };
    setMoveSize(val);
    setStateWhat(newWhat);
    // what.descriptor = val;
    editWhat(newWhat);
  }

  function onChangeMoveWeight(val) {
    const newWhat = { ...stateWhat, cargo_weight: val };
    setMoveWeight(val);
    setStateWhat(newWhat);
    // onChangeTextHandler(
    //   timeout,
    //   set_timeout,
    //   val,
    //   "cargo_weight",
    //   stateData,
    //   actionsProps.updateMoveCargoWeight
    // );
    // what.cargo_weight = val;
    editWhat(newWhat);
  }

  function onChangeSpecialCargo(values) {
    const specialCargoValues = values.map(value => value.label);
    const newWhat = { ...stateWhat, special_cargo: specialCargoValues };
    setSpecialCargo(values);
    setStateWhat(newWhat);
    editWhat(newWhat);
  }

  function onChangemoveVolume(val) {
    const newWhat = { ...stateWhat, cargo_cubic: val };

    setMoveVolume(val);
    setStateWhat(newWhat);
    // what.cargo_cubic = val;
    editWhat(newWhat);
  }
  function onChangeWhatAlert(val) {
    const newWhat = { ...stateWhat, cargo_alert_id: val };
    setMoveTypeAlert(val);
    setStateWhat(newWhat);
    // what.cargo_alert_id = val;
    editWhat(newWhat);
  }

  function onChangeInfoAlert(val) {
    const newWhat = { ...stateWhat, cargo_alert_importance: val };
    setMoveTypeInfo(val);
    setStateWhat(newWhat);
    // what.cargo_alert_importance = val;
    editWhat(newWhat);
  }

  function onChangewhatNotes(val) {
    const newWhat = { ...stateWhat, cargo_note: val };

    setWhatNotes(val);
    setStateWhat(newWhat);
    // what.cargo_note = val;
    editWhat(newWhat);
  }

  function openCam() {
    setShowCamera(true);
  }

  function closeCam() {
    setShowCamera(false);
  }

  async function addItems() {
    // if (roomList.length > 0) {
    // console.log(roomList);
    // roomsopenCloseexpancard()
    setShowAddRooms(true);
    // }
  }

  function back() {
    setShowAddRooms(false);
  }

  function done() {
    setShowAddRooms(false);
    // updateRoom(setLoadingfun, stateData, itemsLocale, whatRoomsDetails);
  }

  function roomUpdateList(itemsLocale) {
    updateRoomData(setLoadingfun, stateData, itemsLocale, whatRoomsDetails);
  }

  function deleteRoom(itemsLocale) {
    deleteRoomData(setLoadingfun, stateData, itemsLocale, whatRoomsDetails);
    // console.log("removing rooms",itemsLocale);
  }

  function handleSubmitEditing(test) {
    // console.log(test);
    specialCargoSelected.push({ id: test, value: test });
    setSpecialCargoSelected(specialCargoSelected);
    // what.special_cargo = specialCargoSelected;
    editWhat(what);
  }

  function handleChipClose(onClose, itemsLocale, id) {
    // console.log(onClose, itemsLocale, id);
    const filteredArray = specialCargoSelected.filter(
      item => item.value !== items.value
    );
    // console.log(filteredArray);
    setSpecialCargoSelected(filteredArray);
    setStateWhat({ ...stateWhat, special_cargo: filteredArray });
    // what.special_cargo = filteredArray;
    editWhat(what);
    // console.log(specialCargoSelected);
    // onChipClose(!error && getSelectedEmails().length > 1);
    onClose();
  }

  return (
    <ContainerWhatSection>
      {/* {roomList.length > 0 && showAddRooms ? (
        <AddRoomDetails
          show={showAddRooms}
          back={back}
          Done={done}
          RoomList={roomList}
        />
      ) : null}
      <OpenCamera show={showCamera} /> */}
      <KeyboardAvoidingView behavior="padding">
        <Form style={styles.form}>
          <View
            style={{
              flexDirection: "row",
              marginBottom: 5,
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <View style={{ flex: 1, marginRight: 5 }}>
              <Label numberOfLines={1} style={styles.lablenew}>
                {moveType ? "MOVE TYPE" : null}
              </Label>
              <Dropdown
                value={moveType || ""}
                fontSize={12}
                style={{
                  fontWeight:"normal",
                  fontFamily: "OpenSans-bold"
                }}
                placeholderTextColor="#cccccc"
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Move Type"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={[
                  {
                    value: "Local Residential", // 1
                    label: "Local Residential"
                  },
                  {
                    value: "Long Distance", // 2
                    label: "Long Distance"
                  },
                  {
                    value: "Corporate", // 3
                    label: "Corporate"
                  },
                  {
                    value: "Onsite Estimate", // 4
                    label: "Onsite Estimate"
                  },
                  {
                    value: "Delivery", // 5
                    label: "Delivery"
                  },
                  {
                    value: "Office", // 6
                    label: "Office"
                  },
                  {
                    value: "Commercial", // 7
                    label: "Commercial"
                  },
                  {
                    value: "Student Moves", // 161
                    label: "Student Moves"
                  },
                  {
                    value: "Industrial", // 162
                    label: "Industrial"
                  },
                  {
                    value: "Institutional", // 163
                    label: "Institutional"
                  },
                  {
                    value: "Film Industry", // 164
                    label: "Film Industry"
                  },
                  {
                    value: "Stagers", // 165
                    label: "Stagers"
                  },
                  {
                    value: "Senior Moves", // 166
                    label: "Senior Moves"
                  },
                  {
                    value: "Social Service", // 167
                    label: "Social Service"
                  },
                  {
                    value: "Internal Moves", // 168
                    label: "Internal Moves"
                  }
                ]}
                inputContainerStyle={{ paddingLeft: 7 }}
                labelHeight={15}
                pickerStyle={{
                  borderBottomColor: "transparent",
                  paddingLeft: 8,
                  borderWidth: 0,
                  width: "35%"
                }}
                baseColor={'#cccccc'}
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
                onChangeText={text => selectMoveType(text)}
              />
            </View>

            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label numberOfLines={1} style={styles.lablenew}>
                {moveSize ? "MOVE SIZE" : null}
              </Label>
              <Dropdown
                value={moveSize || ""}
                fontSize={12}
                style={{
                  fontWeight:"normal",
                  fontFamily: "OpenSans-bold"
                }}
                placeholderTextColor="#cccccc"
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Move Size"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={all_cargo_descriptors}
                inputContainerStyle={{ paddingLeft: 7 }}
                labelHeight={15}
                pickerStyle={{
                  borderBottomColor: "transparent",
                  paddingLeft: 8,
                  borderWidth: 0,
                  width: "35%"
                }}
                dropdownOffset={{ top: 0, left: 20 }}
                baseColor={'#cccccc'}
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                onChangeText={text => selectMovesize(text)}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row" }}>
            <View
              style={{
                flex: 1,
                marginRight: 4,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              {/* <Label numberOfLines={1} style={styles.lablenew}>
                {moveWeight ? "WEIGHT" : null}
              </Label> */}
              <CustomInput
                activeLineWidth={0}
                baseColor={moveWeight ? "#666666" : "#cccccc"}
                borderColor="#cccccc"
                borderRadius={4}
                containerStyle={{
                  marginTop: 14,
                  borderColor: "#ccc",
                  borderWidth: 1
                }}
                focusColorLabel="#666666"
                fontSizeLabel={12}
                fontSizeInput={12}
                inputContainerStyle={{
                  width: "100%",
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                label="WEIGHT"
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                lineWidth={0}
                onChangeText={text => onChangeMoveWeight(text)}
                inputStyle={{ height: 54 }}
                textColor="#444444"
                styleContainer={{ height: 54 }}
                value={`${moveWeight}`}
              />
            </View>

            <View
              style={{
                flex: 1,
                marginLeft: 4,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              {/* <Label numberOfLines={1} style={styles.lablenew}>
                {moveVolume || moveWeight ? "VOLUME" : null}
              </Label> */}
              <CustomInput
                activeLineWidth={0}
                baseColor={moveVolume ? "#666666" : "#cccccc"}
                borderColor="#cccccc"
                borderRadius={4}
                containerStyle={{
                  marginTop: 14,
                  borderColor: "#ccc",
                  borderWidth: 1
                }}
                focusColorLabel="#666666"
                fontSizeLabel={12}
                fontSizeInput={12}
                inputContainerStyle={{
                  width: "100%",
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                label="VOLUME"
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                lineWidth={0}
                onChangeText={text => onChangemoveVolume(text)}
                inputStyle={{ height: 54 }}
                textColor="#444444"
                styleContainer={{ height: 54 }}
                value={`${moveVolume}`}
              />
              {/* <OutlinedTextField
                tintColor="#666666"
                baseColor={moveVolume ? "#666666" : "#cccccc"}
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
                placeholder="Volume"
                onChangeText={text => onChangemoveVolume(text)}
                value={moveVolume}
              /> */}
            </View>
          </View>
          {/* <View style={{flexDirection:'row',zIndex:9999}}>
         <View style={{flex:1,marginRight:5,}}>
               <Selectize
                    chipStyle={styles.chip}
                    chipIconStyle={styles.chipIcon}
                    // error={error}
                    itemId='id'
                    items={items}
                    textColor='#444444'
                    label={specialCargoSelected.length>0?"SPECIAL CARGO":''}
                    selectedItems={specialCargoSelected}
                    labelTextStyle={{fontWeight:'600',fontFamily:'OpenSans-bold'}}
                    labelFontSize={12}
                    tintColor={'#666666'}
                    baseColor={specialCargoSelected.length>0?'#666666':'#cccccc'}
                    fontSize={8}
                    containerStyle={{width:'100%',zIndex:9999}}
                    inputContainerStyle={{width:'100%',height:56.2,backgroundColor:'white',
                    borderWidth: 1,paddingTop:13,paddingLeft:12,paddingBottom:13,
                    borderRadius:4,
                    borderColor: "#cccccc",
                    zIndex:1,
                  }}
                  
                    listStyle={{ backgroundColor: '#fff', position: 'absolute',width:'100%'}}
                    textInputProps={{
                      placeholder:"SPECIAL CARGO",
                      // onSubmitEditing={text => onChangeWhatAlert(text)}
                      onSubmitEditing: handleSubmitEditing,
                      keyboardType: 'email-address',
                      style:{fontSize:14,fontWeight:'600',}
                      
                    }}
                    renderRow={(id, onPress, items) => (
                      <TouchableOpacity
                        activeOpacity={0.6}
                        key={id}
                        onPress={onPress}
                        style={styles.listRow}>
                        <View style={styles.listWrapper}>
                          <View>
                            <Text style={styles.listNameText}>{items.value}</Text>
                          </View>
                        </View>
                      </TouchableOpacity>
                    )}
                    renderChip={(
                      id,
                      onClose,
                      items,
                      style,
                      iconStyle
                    ) => (
                      <Chip
                        key={id}
                        iconStyle={iconStyle}
                        onClose={() => handleChipClose(onClose,items,id)}
                        text={id}
                        style={style}
                      />
                    )}
            
                  />
              </View>
           </View> */}
          <View
            style={{
              flexDirection: "row",
              marginBottom: 5,
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <View style={{ flex: 1, marginRight: 0 }}>
              <Label numberOfLines={1} style={styles.lablenew}>
                {specialCargo.length !==0?"Special Cargo":""}
              </Label>
              <Dropdown
                value={specialCargo}
                data={specialCargosList}
                onChangeText={onChangeSpecialCargo}
                fontSize={12}
                style={{
                  fontWeight:"normal",
                  fontFamily: "OpenSans-bold"
                }}
                placeholderTextColor="#cccccc"
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Special Cargo"
                baseColor={'#cccccc'}
                multiple={true}
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                labelHeight={15}
                pickerStyle={{
                  borderBottomColor: "transparent",
                  paddingLeft: 8,
                  borderWidth: 0,
                  width: "80%"
                }}
                dropdownOffset={{ top: 0, left: 20 }}
                baseColor={'#cccccc'}
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
              />
            </View>
          </View>
          <View style={{ flexDirection: "row" }}>
            <View
              style={{
                flex: 1,
                marginRight: 4,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              {/* <Label numberOfLines={1} style={styles.lablenew}>
                {moveTypeAlert ? "WHAT ALERT" : null}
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
                placeholder="What Alert"
                onChangeText={text => onChangeWhatAlert(text)}
                value={moveTypeAlert}
              /> */}
              <CustomInput
                activeLineWidth={0}
                baseColor={moveTypeAlert ? "#666666" : "#cccccc"}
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
                inputContainerStyle={{
                  width: "100%",
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                label="WHAT ALERT"
                labelOffset={{ y0: 3, y1: -20, x0: 0, x1: -10 }}
                labelTextStyle={{
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold"
                }}
                lineWidth={0}
                onChangeText={text => onChangeWhatAlert(text)}
                inputStyle={{ height: 54 }}
                textColor="#444444"
                styleContainer={{ height: 54 }}
                value={`${moveTypeAlert}`}
              />
            </View>

            <View style={{ flex: 1, marginLeft: 4 }}>
              <Label numberOfLines={1} style={styles.lablenew}>
                {moveTypeInfo ? "ALERT STATUS" : null}
              </Label>
              <Dropdown
                value={moveTypeInfo || ""}
                fontSize={12}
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
                  borderWidth: 0,
                  width: "35%"
                }}
                dropdownOffset={{ top: 0, left: 20 }}
                baseColor={'#cccccc'}
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                onChangeText={text => onChangeInfoAlert(text)}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row", marginBottom: 5 }}>
            <View style={{ flex: 1 }}>
              {/* <Label numberOfLines={1} style={styles.lablenew}>
                {whatNotes ? "NOTES" : null}
              </Label>
              <OutlinedTextField
                tintColor="#666666"
                baseColor={whatNotes ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 20, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                multiline
                inputContainerStyle={{
                  width: "100%",
                  height: 100,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc"
                }}
                style={{ height: 100 }}
                placeholder="Notes"
                onChangeText={text => onChangewhatNotes(text)}
                value={whatNotes}
              /> */}
              <CustomInput
                activeLineWidth={0}
                baseColor={whatNotes ? "#666666" : "#cccccc"}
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
                onChangeText={text => onChangewhatNotes(text)}
                inputStyle={{ height: 100, paddingTop: 10 }}
                textColor="#444444"
                styleContainer={{ height: 100 }}
                value={whatNotes}
                multiline
                textAlignVertical="top"
              />
            </View>
          </View>
        </Form>
      </KeyboardAvoidingView>

      {selectedRoomList.length > 0 ? (
        <View>
          {selectedRoomList.map((item, key) => (
            <RoomList
              key={key}
              roomUpdateList={roomUpdateList}
              ItemList={item}
              index={key}
              deleteRoom={deleteRoom}
            />
          ))}
        </View>
      ) : null}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Button
          onPress={() => {
            addItems();
          }}
          style={styles.modalBtn}
        >
          <TextAddress>Add Rooms</TextAddress>
        </Button>
        <TouchableOpacity
          onPress={openCam}
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <MaterialIcons name="menu" size={19} color="#4285f4" />
          <Text style={styles.BtnText}>Item List</Text>
        </TouchableOpacity>
      </View>
      {/* <Modal isVisible={showCamera} style={styles.modal}>
        <TouchableOpacity
          onPress={closeCam}
          style={[
            styles.modalBtn,
            styles.modalBtnSecondary,
            styles.buttonAlign
          ]}
        >
          <TextAddress>Close Modal</TextAddress>
        </TouchableOpacity>
        <AddPhoto />
      </Modal> */}
      {/* {roomList.length > 0 && showAddRooms ? ( */}
      <Modal isVisible={showAddRooms} style={styles.modal}>
        <AddRoomDetails
          back={back}
          Done={done}
          RoomList={roomList}
          stateData={stateData}
          whatRoomsDetails={whatRoomsDetails}
        />
      </Modal>
      {/* ) : null} */}
    </ContainerWhatSection>
  );
}
