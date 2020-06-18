// /* eslint-disable camelcase */
// import React, { useEffect, useState } from "react";

// import {
//   ContainerWhatSection,
//   ContentValuesWhatSection,
//   Label,
//   TagValue
// } from "./styles";

// export default function WhatSection({ what }) {
//   const [state_what, set_state_what] = useState({});

//   useEffect(() => {
//     set_state_what(what);
//   }, [what]);

//   return (
//     <ContainerWhatSection>
//       {state_what && state_what.cargo_type ? (
//         <ContentValuesWhatSection isFirst>
//           <Label>Cargo Type</Label>
//           <TagValue>{state_what.cargo_type}</TagValue>
//         </ContentValuesWhatSection>
//       ) : null}

//       {state_what && state_what.descriptor ? (
//         <ContentValuesWhatSection>
//           <Label>Descriptor</Label>
//           <TagValue>{state_what.descriptor}</TagValue>
//         </ContentValuesWhatSection>
//       ) : null}

//       {state_what && state_what.cargo_room ? (
//         <ContentValuesWhatSection>
//           <Label>#Rooms</Label>
//           <TagValue>{state_what.cargo_room}</TagValue>
//         </ContentValuesWhatSection>
//       ) : null}

//       {state_what && state_what.cargo_weight ? (
//         <ContentValuesWhatSection>
//           <Label>Weight</Label>
//           <TagValue>{state_what.cargo_weight}</TagValue>
//         </ContentValuesWhatSection>
//       ) : null}

//       {state_what && state_what.cargo_cubic ? (
//         <ContentValuesWhatSection>
//           <Label>Volume</Label>
//           <TagValue>{state_what.cargo_cubic}</TagValue>
//         </ContentValuesWhatSection>
//       ) : null}

//       {state_what && state_what.cargo_note ? (
//         <ContentValuesWhatSection>
//           <Label>Notes</Label>
//           <TagValue>{state_what.cargo_note}</TagValue>
//         </ContentValuesWhatSection>
//       ) : null}
//     </ContainerWhatSection>
//   );
// }
/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";

import {
  ContainerWhatSection,
  ContentValuesWhatSection,
  TextAddress,
  TagValue
} from "./styles";
import {
  Content,
  Form,
  Label,
  Item,
  Input,
  Button,
  Textarea,
  Picker,
  Icon,
  Segment
} from "native-base";
import {
  KeyboardAvoidingView,
  SafeAreaView,
  FlatList,
  Text,
  TouchableOpacity,
  View,
  AsyncStorage
} from "react-native";
import AddRoomDetails from "./AddRoom";
import styles from "./styles";
import RoomList from "./RoomList";
import OpenCamera from "../OpenCamera";
import { RoomDetails } from "../../api";
// import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import {
  TextField,
  FilledTextField,
  OutlinedTextField
} from "react-native-material-textfield";
import { Dropdown } from "react-native-material-dropdown";
import { Chip, Selectize } from "react-native-material-selectize";
import { func } from "prop-types";
export default function WhatSection({
  setLoadingfun,
  stateData,
  what,
  allRoomsList,
  editShowSave,
  whatRoomslist,
  updateRoom,
  whatRoomsDeatils
}) {
  // console.log(what,'what');
  const [state_what, set_state_what] = useState({});
  const [ActiveAlertBox, set_ActiveAlertBox] = useState(1);
  const [pickerInput, set_pickerInput] = useState(false);
  const [showAddRooms, set_showAddRooms] = useState(false);
  const [showCamera, set_showCamera] = useState(false);
  const [moveTypeAlert, set_moveTypeAlert] = useState(what.cargo_alert_id);
  const [moveTypeInfo, set_moveTypeInfo] = useState(
    what.cargo_alert_importance
  );
  const [moveType, set_moveType] = useState(what.cargo_type);
  const [moveSize, set_moveSize] = useState(what.descriptor);
  const [MoveVolume, set_MoveVolume] = useState(what.cargo_cubic);
  const [MoveWeight, set_MoveWeight] = useState(what.cargo_weight);
  const [specialCargo, set_specialCargo] = useState("");
  const [WhatNotes, set_WhatNotes] = useState(what.cargo_note);
  const [disableInput, set_disableInput] = useState(false);
  const [roomList, set_roomList] = useState(
    allRoomsList.length > 0 ? allRoomsList : []
  );
  const [SelectedRoomList, set_SelectedRoomList] = useState(
    whatRoomslist.length > 0 ? whatRoomslist : []
  );
  const [SpecialCargoSelected, set_SpecialCargoSelected] = useState([]);
  useEffect(() => {
    set_state_what(what);
    // console.log(whatRoomslist, "test");
    // setrooms();
  }, [what, whatRoomslist]);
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
  //     set_roomList(responseJson.data);
  //     setTimeout(() => {
  //       responseJson.data.forEach((element,index) => {
  //         if(whatRoomslist[element.id])
  //         {
  //           console.log(whatRoomslist[element.id][0].quantity,'testcount')
  //           element.alreadySelected=true;
  //           element.count=whatRoomslist[element.id][0].quantity;
  //           SelectedRoomList.push(whatRoomslist[element.id]);
  //           set_SelectedRoomList(SelectedRoomList);
  //           set_roomList(responseJson.data);
  //         }
  //         else{
  //           element.alreadySelected=false;
  //           element.count=0
  //           set_roomList(responseJson.data);
  //         }
  //     });
  //     }, 300);

  //     });

  // }

  function Editwhat(item) {
    // set_disableInput(true);
    editShowSave("what", true, item);
  }
  // function Sumbitwhat(data){
  //   set_disableInput(!disableInput);
  //   submitWhatData(data);
  // }

  function selectMoveType(val) {
    set_moveType(val);
    what.cargo_type = val;
    Editwhat(what);
  }
  function selectMovesize(val) {
    set_moveSize(val);
    what.descriptor = val;
    Editwhat(what);
  }
  function onChangeMoveWeight(val) {
    set_MoveWeight(val);
    what.cargo_weight = val;
    Editwhat(what);
  }
  function onChangeMoveVolume(val) {
    set_MoveVolume(val);
    what.cargo_cubic = val;
    Editwhat(what);
  }
  function onChangeWhatAlert(val) {
    set_moveTypeAlert(val);
    what.cargo_alert_id = val;
    Editwhat(what);
  }
  function onChangeInfoAlert(val) {
    set_moveTypeInfo(val);
    what.cargo_alert_importance = val;
    Editwhat(what);
  }
  function onChangeWhatNotes(val) {
    set_WhatNotes(val);
    what.cargo_note = val;
    Editwhat(what);
  }

  function OpenCam() {
    set_showCamera(true);
  }
  function CloseCam() {
    set_showCamera(false);
  }
  async function addItems() {
    if (roomList.length > 0) {
      // console.log(roomList);
      // roomsopenCloseexpancard()
      set_showAddRooms(true);
    }
  }
  function back() {
    set_showAddRooms(false);
  }
  function done(items) {
    set_showAddRooms(false);
    updateRoom(setLoadingfun, stateData, items, whatRoomsDeatils);
  }
  function handleSubmitEditing(test) {
    // console.log(test);
    SpecialCargoSelected.push({ id: test, value: test });
    set_SpecialCargoSelected(SpecialCargoSelected);
    what.special_cargo = SpecialCargoSelected;
    Editwhat(what);
  }

  function handleChipClose(onClose, items, id) {
    // console.log(onClose, items, id);
    let filteredArray = SpecialCargoSelected.filter(
      item => item.value !== items.value
    );
    // console.log(filteredArray);
    set_SpecialCargoSelected(filteredArray);
    what.special_cargo = filteredArray;
    Editwhat(what);
    // console.log(SpecialCargoSelected);
    // onChipClose(!error && getSelectedEmails().length > 1);
    onClose();
  }
  return (
    <ContainerWhatSection>
      {roomList.length > 0 && showAddRooms ? (
        <AddRoomDetails
          show={showAddRooms}
          back={back}
          Done={done}
          RoomList={roomList}
        />
      ) : null}
      <OpenCamera show={showCamera} />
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
                value={moveType}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Move Type"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor={"#444444"}
                data={[
                  {
                    value: "1",
                    label: "Local Residential"
                  },
                  {
                    value: "2",
                    label: "Long Distance"
                  },
                  {
                    value: "3",
                    label: "Corporate"
                  },
                  {
                    value: "4",
                    label: "Onsite Estimate"
                  },
                  {
                    value: "5",
                    label: "Delivery"
                  },
                  {
                    value: "6",
                    label: "Office"
                  },
                  {
                    value: "7",
                    label: "Commercial"
                  },
                  {
                    value: "161",
                    label: "Student Moves"
                  },
                  {
                    value: "162",
                    label: "Industrial"
                  },
                  {
                    value: "163",
                    label: "Institutional"
                  },
                  {
                    value: "164",
                    label: "Film Industry"
                  },
                  {
                    value: "165",
                    label: "Stagers"
                  },
                  {
                    value: "166",
                    label: "Senior Moves"
                  },
                  {
                    value: "167",
                    label: "Social Service"
                  },
                  {
                    value: "168",
                    label: "Internal Moves"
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
                onChangeText={text => selectMoveType(text)}
              />
              {/* </Item> */}
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label numberOfLines={1} style={styles.lablenew}>
                {moveSize ? "MOVE SIZE" : null}
              </Label>
              <Dropdown
                value={moveSize}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Move Size"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor={"#444444"}
                data={[
                  {
                    value: "Piano",
                    label: "Piano"
                  },
                  {
                    value: "Large Move",
                    label: "Large Move"
                  },
                  {
                    value: "Few Items",
                    label: "Few Items"
                  },
                  {
                    value: "Small Apartment",
                    label: "Small Apartment"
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
              <Label numberOfLines={1} style={styles.lablenew}>
                {MoveWeight ? "WEIGHT" : null}
              </Label>
              <OutlinedTextField
                tintColor={"#666666"}
                baseColor={MoveWeight ? "#666666" : "#cccccc"}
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
                placeholder="Weight"
                onChangeText={text => onChangeMoveWeight(text)}
                value={MoveWeight}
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
              <Label numberOfLines={1} style={styles.lablenew}>
                {MoveVolume ? "VOLUME" : null}
              </Label>
              <OutlinedTextField
                tintColor={"#666666"}
                baseColor={MoveVolume ? "#666666" : "#cccccc"}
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
                onChangeText={text => onChangeMoveVolume(text)}
                value={MoveVolume}
              />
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
                    label={SpecialCargoSelected.length>0?"SPECIAL CARGO":''}
                    selectedItems={SpecialCargoSelected}
                    labelTextStyle={{fontWeight:'600',fontFamily:'OpenSans-bold'}}
                    labelFontSize={12}
                    tintColor={'#666666'}
                    baseColor={SpecialCargoSelected.length>0?'#666666':'#cccccc'}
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
          <View style={{ flexDirection: "row" }}>
            <View
              style={{
                flex: 1,
                marginRight: 4,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <Label numberOfLines={1} style={styles.lablenew}>
                {moveTypeAlert ? "WHAT ALERT" : null}
              </Label>
              <OutlinedTextField
                tintColor={"#666666"}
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
              />
            </View>
            <View style={{ flex: 1, marginLeft: 4 }}>
              <Label numberOfLines={1} style={styles.lablenew}>
                {moveTypeInfo ? "ALERT STATUS" : null}
              </Label>
              <Dropdown
                value={moveTypeInfo}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Alert Status"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor={"#444444"}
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
                onChangeText={text => onChangeInfoAlert(text)}
              />
            </View>
          </View>
          <View style={{ flexDirection: "row", marginBottom: 5 }}>
            <View style={{ flex: 1 }}>
              <Label numberOfLines={1} style={styles.lablenew}>
                {WhatNotes ? "NOTES" : null}
              </Label>
              <OutlinedTextField
                tintColor={"#666666"}
                baseColor={WhatNotes ? "#666666" : "#cccccc"}
                fontSize={14}
                labelOffset={{ y0: 20, y1: -20, x0: 0, x1: -10 }}
                activeLineWidth={0}
                lineWidth={0}
                textColor="#444444"
                multiline={true}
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
                onChangeText={text => onChangeWhatNotes(text)}
                value={WhatNotes}
              />
            </View>
          </View>
        </Form>
      </KeyboardAvoidingView>
      {whatRoomslist.length > 0 ? (
        <View>
          {whatRoomslist.map((item, key) => {
            return <RoomList key={key} ItemList={item} />;
          })}
        </View>
      ) : null}
      <View style={{ flexDirection: "row" }}>
        <View style={{ flex: 1, alignItems: "flex-start" }}>
          <Button
            onPress={() => {
              addItems();
            }}
            style={[styles.modalBtn, styles.modalBtnSecondary]}
          >
            <TextAddress> + Rooms </TextAddress>
          </Button>
        </View>
        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <Button
            onPress={() => {
              OpenCam();
            }}
            style={[styles.modalBtn, styles.modalBtnSecondary]}
          >
            <TextAddress>Photos</TextAddress>
          </Button>
        </View>
      </View>
    </ContainerWhatSection>
  );
}
