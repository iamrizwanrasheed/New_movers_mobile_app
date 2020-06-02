/* eslint-disable camelcase */
import React, { useState, useEffect} from "react";
import { Body, Button, CheckBox, Form, Icon, Item, Label } from "native-base";
import {
  KeyboardAvoidingView,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Dropdown } from "react-native-material-dropdown";
import { FontAwesome5 } from "@expo/vector-icons";
import { OutlinedTextField } from "react-native-material-textfield";
import styles from "./stylesNative";

// Loader component
export default function LoadingDeatils({
  loadingDetailsData,
  show,
  back,
  done
}) {
  const [loadingDetails, setLoadingDetails] = useState({});

  useEffect(() => {
    setLoadingDetails(loadingDetailsData)
  }, [loadingDetailsData]);
  function onChangeBuildingType(val) {
    console.log(val);
    setLoadingDetails({
      ...loadingDetails,
      building_type: val
    });
    loadingDetailsData.building_type=val;
    console.log(loadingDetails,loadingDetailsData);
  }

  function onChangeFloorLevel(val) {
    setLoadingDetails({
      ...loadingDetails,
      floor_level: val
    });
    loadingDetailsData.floor_level=val;
  }

  function onChangeParking(val) {
    setLoadingDetails({
      ...loadingDetails,
      parking: val
    });
    loadingDetailsData.parking=val;
  }

  function onChangeAccessCode(val) {
    setLoadingDetails({
      ...loadingDetails,
      access_code: val
    });
    loadingDetailsData.access_code=val;
  }

  function onChangeStairsInside(val) {
    setLoadingDetails({
      ...loadingDetails,
      stairs_inside: val
    });
    loadingDetailsData.stairs_inside=val;
  }

  function onChangeStairsOutside(val) {
    setLoadingDetails({
      ...loadingDetails,
      stairs_outside: val
    });
    loadingDetailsData.stairs_outside=val;
  }

  function onChangePacesInside(val) {
    setLoadingDetails({
      ...loadingDetails,
      paces_inside: val
    });
    loadingDetailsData.paces_inside=val;
  }

  function onChangePacesOutside(val) {
    setLoadingDetails({
      ...loadingDetails,
      paces_outside: val
    });
    loadingDetailsData.paces_outside=val;
  }

  function onChangeElevator() {
    setLoadingDetails({
      ...loadingDetailsData,
      elevator: !loadingDetailsData.elevator
    });
    loadingDetailsData.elevator=!loadingDetailsData.elevator;
  }

  function onChangeWheelChairAccess() {
    setLoadingDetails({
      ...loadingDetailsData,
      wheelchair_access: !loadingDetailsData.wheelchair_access
    });
    loadingDetailsData.wheelchair_access=!loadingDetailsData.wheelchair_access;
  }

  function onChangeNotes(val) {
    setLoadingDetails({
      ...loadingDetailsData,
      loading_detail: val
    });
    loadingDetailsData.loading_detail=val;
  }
  console.log(loadingDetails,'inner');

  return (
    <Modal
      transparent
      animationType="none"
      visible={show}
      onRequestClose={() => {
        console.log("close modal");
      }}
    >
      <View style={styles.modalBackground}>
        <View
          style={{
            flexDirection: "row",
            height: 70,
            backgroundColor: "white",
            borderBottomWidth: 1,
            borderColor: "#666"
          }}
        >
          <View style={{ flex: 1, justifyContent: "flex-end" }}>
            <TouchableOpacity
              style={{ marginLeft: 10, width: 30, height: 30 }}
              onPress={() => back()}
            >
              <Text style={{ color: "white", fontSize: 20 }}>
                <FontAwesome5 name="arrow-left" size={20} color="#888888" />
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flex: 2,
              alignItems: "center",
              justifyContent: "flex-end"
            }}
          >
            <Text
              style={{
                color: "#666666",
                fontFamily: "OpenSans-bold",
                fontSize: 16,
                fontWeight: "600",
                padding: 8
              }}
            >
              Loading Deatils
            </Text>
          </View>
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "flex-end"
            }}
          >
            <TouchableOpacity style={{ marginRight: 10 }}>
              <Text style={{ color: "white", fontSize: 20 }}>
                {/* <Ionicons name="ios-arrow-round-back" size={30} color="#fff" /> */}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ backgroundColor: "#eee", flex: 1 }}
        >
          <View style={{ backgroundColor: "transparent", flex: 1, margin: 15 }}>
            <KeyboardAvoidingView behavior="padding">
              <Form style={styles.form}>
                <View style={{ flexDirection: "row" }}>
                  <View style={{ flex: 1, marginRight: 5 }}>
                    <Label
                      numberOfLines={1}
                      style={{
                        paddingLeft: 5,
                        color: "#666666",
                        fontSize: 12,
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold",
                        width: "100%",
                        marginBottom: 3,
                        minHeight: 16
                      }}
                    >
                      {loadingDetails.building_type
                        ? "BUILDING TYPE"
                        : null}
                    </Label>

                    <Dropdown
                      value={loadingDetails?.building_type || ""}
                      fontSize={14}
                      activeLineWidth={0}
                      lineWidth={0}
                      placeholder="BUILDING TYPE"
                      placeholderStyle={{
                        color: "#cccccc",
                        fontFamily: "OpenSans-bold",
                        fontSize: 14
                      }}
                      textColor="#444444"
                      data={[
                        {
                          value: "House",
                          label: "House"
                        },
                        {
                          value: "Townhouse",
                          label: "Townhouse"
                        },
                        {
                          value: "Walk-Up",
                          label: "Walk-Up"
                        },
                        {
                          value: "Commercial",
                          label: "Commercial"
                        },
                        {
                          value: "Tower",
                          label: "Tower"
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
                      onChangeText={text => onChangeBuildingType(text)}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 5 }}>
                    <Label
                      numberOfLines={1}
                      style={{
                        paddingLeft: 5,
                        color: "#666666",
                        fontSize: 12,
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold",
                        width: "100%",
                        marginBottom: 3,
                        minHeight: 16
                      }}
                    >
                      {loadingDetails.floor_level ? "FLOOR LEVEL" : null}
                    </Label>

                    <Dropdown
                      value={loadingDetails?.floor_level || ""}
                      fontSize={14}
                      activeLineWidth={0}
                      lineWidth={0}
                      placeholder="FLOOR LEVEL"
                      placeholderStyle={{
                        color: "#cccccc",
                        fontFamily: "OpenSans-bold",
                        fontSize: 14
                      }}
                      textColor="#444444"
                      data={[
                        {
                          value: "Basement",
                          label: "Basement"
                        },
                        {
                          value: "Main",
                          label: "Main"
                        },
                        {
                          value: "Second",
                          label: "Second"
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
                      onChangeText={text => onChangeFloorLevel(text)}
                    />
                  </View>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <View style={{ flex: 1, marginRight: 5 }}>
                    <Label
                      numberOfLines={1}
                      style={{
                        paddingLeft: 5,
                        color: "#666666",
                        fontSize: 12,
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold",
                        width: "100%",
                        marginBottom: 3,
                        minHeight: 16
                      }}
                    >
                      {loadingDetails.parking ? "PARKING" : null}
                    </Label>

                    <Dropdown
                      value={loadingDetails?.parking || ""}
                      fontSize={14}
                      activeLineWidth={0}
                      lineWidth={0}
                      placeholder="PARKING"
                      placeholderStyle={{
                        color: "#cccccc",
                        fontFamily: "OpenSans-bold",
                        fontSize: 14
                      }}
                      textColor="#444444"
                      data={[
                        {
                          value: "Street",
                          label: "Street"
                        },
                        {
                          value: "Alley",
                          label: "Alley"
                        },
                        {
                          value: "Driveway",
                          label: "Driveway"
                        },
                        {
                          value: "Loading Dock",
                          label: "Loading Dock"
                        },
                        {
                          value: "Permit Required",
                          label: "Permit Required"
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
                      onChangeText={text => onChangeParking(text)}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 5 }}>
                    <OutlinedTextField
                      containerStyle={{ marginTop: 20 }}
                      labelTextStyle={{
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold"
                      }}
                      labelFontSize={12}
                      tintColor="#666666"
                      baseColor={
                        loadingDetails.access_code ? "#666666" : "#cccccc"
                      }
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
                      label="ACCESS CODE"
                      onChangeText={text => onChangeAccessCode(text)}
                      value={loadingDetails.access_code}
                    />
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    paddingBottom: 10,
                    paddingTop: 10
                  }}
                >
                  <Text style={{ fontWeight: "600", fontSize: 18 }}>
                    Truck To Building Door
                  </Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <View style={{ flex: 1, marginRight: 5 }}>
                    <OutlinedTextField
                      containerStyle={{ marginTop: 20 }}
                      labelTextStyle={{
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold"
                      }}
                      labelFontSize={12}
                      tintColor="#666666"
                      baseColor={
                        loadingDetails.stairs_inside ? "#666666" : "#cccccc"
                      }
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
                      label="STAIRS"
                      onChangeText={text => onChangeStairsInside(text)}
                      value={loadingDetails.stairs_inside}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 5 }}>
                    <OutlinedTextField
                      containerStyle={{ marginTop: 20 }}
                      labelTextStyle={{
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold"
                      }}
                      labelFontSize={12}
                      tintColor="#666666"
                      baseColor={
                        loadingDetails.stairs_outside
                          ? "#666666"
                          : "#cccccc"
                      }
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
                      label="PACES"
                      onChangeText={text => onChangeStairsOutside(text)}
                      value={loadingDetails.stairs_outside}
                    />
                  </View>
                  <View style={{ flex: 1, justifyContent: "center" }}>
                    <Item style={{ marginLeft: 0, borderBottomWidth: 0 }}>
                      <CheckBox
                        noBorder
                        checked={loadingDetails.wheelchair_access}
                        onPress={() => onChangeWheelChairAccess()}
                      />
                      <Body style={{ paddingLeft: 15 }}>
                        <Text>WHEELCHAIR ACCESS</Text>
                      </Body>
                    </Item>
                  </View>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    paddingBottom: 10,
                    paddingTop: 10
                  }}
                >
                  <Text style={{ fontWeight: "600", fontSize: 18 }}>
                    Building Door To Your Door
                  </Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <View style={{ flex: 1, marginRight: 5 }}>
                    <OutlinedTextField
                      containerStyle={{ marginTop: 20 }}
                      labelTextStyle={{
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold"
                      }}
                      labelFontSize={12}
                      tintColor="#666666"
                      baseColor={
                        loadingDetails.paces_inside ? "#666666" : "#cccccc"
                      }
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
                      label="STAIRS"
                      onChangeText={text => onChangePacesInside(text)}
                      value={loadingDetails.paces_inside}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 5 }}>
                    <OutlinedTextField
                      containerStyle={{ marginTop: 20 }}
                      labelTextStyle={{
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold"
                      }}
                      labelFontSize={12}
                      tintColor="#666666"
                      baseColor={
                        loadingDetails.paces_outside ? "#666666" : "#cccccc"
                      }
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
                      label="PACES"
                      onChangeText={text => onChangePacesOutside(text)}
                      value={loadingDetails.paces_outside}
                    />
                  </View>
                  <View style={{ flex: 1, justifyContent: "center" }}>
                    <Item style={{ marginLeft: 0, borderBottomWidth: 0 }}>
                      <CheckBox
                        noBorder
                        checked={loadingDetails.elevator}
                        onPress={() => onChangeElevator()}
                      />
                      <Body style={{ paddingLeft: 15 }}>
                        <Text>ELEVATOR</Text>
                      </Body>
                    </Item>
                  </View>
                </View>

                <View style={{ flexDirection: "row", marginBottom: 10 }}>
                  <View style={{ flex: 1 }}>
                    <OutlinedTextField
                      containerStyle={{ marginTop: 20 }}
                      labelTextStyle={{
                        fontWeight: "600",
                        fontFamily: "OpenSans-bold"
                      }}
                      labelFontSize={12}
                      tintColor="#666666"
                      baseColor={
                        loadingDetails.loading_detail
                          ? "#666666"
                          : "#cccccc"
                      }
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
                      placeholder="Describe the path from your door to our truck . The more detailed the information you give now, the more prepared we can be on move day"
                      label="NOTES"
                      value={loadingDetails.loading_detail}
                      onChangeText={text => onChangeNotes(text)}
                    />
                  </View>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <View style={{ flex: 1, alignItems: "flex-start" }}>
                    <Button style={[styles.modalBtn, styles.modalBtnSecondary]}>
                      <Icon
                        style={{
                          fontSize: 14,
                          marginLeft: 0,
                          marginRight: 5,
                          color: "#444444"
                        }}
                        type="FontAwesome"
                        name="plus"
                      />
                      <Text
                        style={{
                          fontSize: 14,
                          color: "#444444",
                          fontWeight: "700",
                          fontFamily: "OpenSans-bold"
                        }}
                      >
                        Photos
                      </Text>
                    </Button>
                  </View>
                  <View style={{ flex: 1, alignItems: "flex-end" }}>
                    <Button
                      iconLeft
                      style={[styles.modalBtn, styles.modalBtndone]}
                      onPress={() => done(loadingDetailsData)}
                    >
                      <Icon
                        style={{
                          fontSize: 14,
                          marginLeft: 0,
                          marginRight: 5
                        }}
                        type="FontAwesome"
                        name="check"
                      />
                      <Text
                        style={{
                          fontSize: 14,
                          color: "white",
                          fontWeight: "700",
                          fontFamily: "OpenSans-bold"
                        }}
                      >
                        Done
                      </Text>
                    </Button>
                  </View>
                </View>
              </Form>
            </KeyboardAvoidingView>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

// import React from "react";
// import { CheckBox } from "native-base";
// import { ScrollView } from "react-native";

// import { LoadingDataTouchableOpacity, TextForButtonBlue } from "../styles";
// import {
//   ContentModal,
//   ContentTitleModal,
//   TitleLoading,
//   StartAddressTextModal,
//   ContentBuildAndFloor,
//   ContentValuesBuildAndFloor,
//   LabelBuildAndFloor,
//   ValueBuildAndFloor,
//   ContentParking,
//   ValueParking,
//   ContentTruck,
//   ContentValuesTruck,
//   LabelTruck,
//   ValueTruck,
//   // ContentWheelchair,
//   // LabelWheelchair,
//   // ContentCheckbox,
//   ContentButtonModal,
//   NotesContent
//   // ButtonCloseModal
// } from "./styles";

// export default function ModalWhere({ whereLocation, toggleCloseModal }) {
//   return (
//     <ContentModal>
//       <ContentTitleModal>
//         <TitleLoading>Loading Details</TitleLoading>

//         {whereLocation && whereLocation.start_address ? (
//           <StartAddressTextModal>
//             {whereLocation.start_address}
//           </StartAddressTextModal>
//         ) : null}
//       </ContentTitleModal>

//       <ContentBuildAndFloor>
//         <ContentValuesBuildAndFloor>
//           <LabelBuildAndFloor>BUILDING TYPE</LabelBuildAndFloor>
//           <ValueBuildAndFloor
//             editable={false}
//             value={whereLocation.building_type}
//           />
//         </ContentValuesBuildAndFloor>

//         <ContentValuesBuildAndFloor>
//           <LabelBuildAndFloor>FLOOR LEVEL</LabelBuildAndFloor>
//           <ValueBuildAndFloor
//             editable={false}
//             value={whereLocation.floor_level}
//           />
//         </ContentValuesBuildAndFloor>
//       </ContentBuildAndFloor>

//       <ContentParking>
//         <LabelBuildAndFloor>PARKING</LabelBuildAndFloor>
//         <ValueParking ditable={false} value={whereLocation.parking} />
//       </ContentParking>

//       <ContentTitleModal>
//         <TitleLoading style={{ fontSize: 16 }}>
//           Truck To Building Door
//         </TitleLoading>
//       </ContentTitleModal>

//       <ContentTruck>
//         <ContentValuesTruck>
//           <LabelTruck>STAIRS</LabelTruck>
//           <ValueTruck ditable={false} value={whereLocation.stairs_inside} />
//         </ContentValuesTruck>

//         <ContentValuesTruck>
//           <LabelBuildAndFloor>PACES</LabelBuildAndFloor>
//           <ValueBuildAndFloor
//             editable={false}
//             value={whereLocation.stairs_outside}
//           />
//         </ContentValuesTruck>

//         <ContentValuesTruck style={{ width: "35%" }}>
//           <LabelBuildAndFloor>WHEELCHAIR ACCESS</LabelBuildAndFloor>
//           <CheckBox
//             style={{ borderRadius: 5 }}
//             checked={whereLocation.wheelchair_access}
//             color="#4285f4"
//           />
//         </ContentValuesTruck>
//       </ContentTruck>

//       <ContentTitleModal>
//         <TitleLoading style={{ fontSize: 16 }}>
//           Building Door To Your Door
//         </TitleLoading>
//       </ContentTitleModal>

//       <ContentTruck>
//         <ContentValuesTruck>
//           <LabelTruck>STAIRS</LabelTruck>
//           <ValueTruck>{whereLocation.paces_inside}</ValueTruck>
//         </ContentValuesTruck>

//         <ContentValuesTruck>
//           <LabelBuildAndFloor>PACES</LabelBuildAndFloor>
//           <ValueBuildAndFloor
//             editable={false}
//             value={whereLocation.paces_outside}
//           />
//         </ContentValuesTruck>

//         <ContentValuesTruck>
//           <LabelBuildAndFloor>ELEVATOR</LabelBuildAndFloor>
//           <CheckBox
//             style={{ borderRadius: 5 }}
//             checked={whereLocation.elevator}
//             color="#4285f4"
//           />
//         </ContentValuesTruck>
//       </ContentTruck>

//       <ContentParking>
//         <LabelBuildAndFloor>Notes</LabelBuildAndFloor>
//         <ScrollView
//           style={{
//             color: "#4c4c4c",
//             borderColor: "gray",
//             borderRadius: 5,
//             borderWidth: 0.5,
//             maxHeight: 70,
//             paddingLeft: 5,
//             paddingRight: 5
//           }}
//         >
//           <NotesContent>{whereLocation.loading_detail}</NotesContent>
//         </ScrollView>
//         {/* <ValueParking ditable={false} value={whereLocation.loading_detail} /> */}
//       </ContentParking>

//       <ContentButtonModal>
//         <LoadingDataTouchableOpacity onPress={() => toggleCloseModal(-1)}>
//           <TextForButtonBlue>Done</TextForButtonBlue>
//         </LoadingDataTouchableOpacity>
//       </ContentButtonModal>
//     </ContentModal>
//   );
// }
