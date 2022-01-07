/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";

// import { Chip, Selectize } from "react-native-material-selectize";
import { Dropdown } from "react-native-material-dropdown";
// import { FontAwesome5, Ionicons } from "@expo/vector-icons";

import { Form, Label } from "native-base";
import { Image, KeyboardAvoidingView, Text, View } from "react-native";
// import { OutlinedTextField } from "rn-material-ui-textfield";

import CustomInput from "../CustomInput";

import ContainerHowSection from "./styles";
import CrewList from "./crewLIst";
import styles from "./stylesNative";

const groupImage = require("../../images/group.png");

export default function HowSection({
  how,
  editShowSave,
  calendar_truck_group_id
}) {
  // eslint-disable-next-line no-unused-vars
  const [stateHow, setStateHow] = useState({});

  // const [activeAlertBox, setActiveAlertBox] = useState(1);
  const [workGroup, setWorkGroup] = useState(calendar_truck_group_id);
  const [truck, setTruck] = useState(how?.truck?.truck?.description);
  const [noofMovers, setNoofMovers] = useState(
    how?.truck.number_man_id == null ? "" : how.truck.number_man_id
  );
  const [notes, setNotes] = useState(how?.equipment_note);
  const [moveTypeAlert, setMoveTypeAlert] = useState(
    how?.truck?.equipment_alert_importance
  );
  const [moveType, setMoveType] = useState(how?.truck.equipment_alert_id);
  // const [disableInput, setDisableInput] = useState(false);
  // const [selectedFurnitureItems, setSelectedFurnitureItems] = useState([]);
  // const [selectedPackageItems, setSelectedPackageItems] = useState([]);
  useEffect(() => {
    const newHow = {
      ...how,
      truck: {
        ...how.truck,
        group: calendar_truck_group_id
      }
    };

    setStateHow(newHow);
  }, [how, calendar_truck_group_id]);

  // const furnitureItems = [
  //   { id: "Packing", value: "Packing" },
  //   { id: "Unpacking ", value: "Unpacking" },
  //   { id: "Crating", value: "Crating" },
  //   { id: "Hoisting", value: "Hoisting" },
  //   { id: "Storage", value: "Storage" },
  //   { id: "Application Installation", value: " Application Installation" },
  //   { id: "Dismantle & Assembl", value: "Dismantle & Assembl" },
  //   { id: "Power Tailgate", value: "Power Tailgate" }
  // ];
  // const packageItems = [
  //   { id: "Boxes and Paper", value: "Boxes and Paper" },
  //   { id: "Bed Bags", value: "Bed Bags" },
  //   { id: "Shrink Wrapping", value: "Shrink Wrapping" },
  //   { id: "Packaging Disposal", value: "Packaging Disposal" },
  //   { id: "Box Delivery", value: "Box Delivery" },
  //   { id: "Recycled Boxes", value: "Recycled Boxes" },
  //   { id: "Used Box Pickup", value: "Used Box Pickup" },
  //   { id: "Reusable Totes", value: "Reusable Totes" },
  //   { id: "Wardrobe Boxes", value: "Wardrobe Boxes" },
  //   { id: "Rental Wardrobes", value: "Rental Wardrobes" }
  // ];

  function editHow(item) {
    // set_disableInput(true);
    editShowSave("how", true, item);
  }

  // function SumbitHow(data){
  //   set_disableInput(!disableInput);
  //   submitHowdata(data);
  // }

  function onChangeWorkGroup(val) {
    setWorkGroup(val);

    editHow({
      ...how,
      truck: {
        ...how.truck,
        group: val
      }
    });
  }

  function onChangeTruck(val) {
    setTruck(val);

    editHow({
      ...how,
      truck: {
        ...how.truck,
        truck: {
          ...how.truck.truck,
          description: val
        }
      }
    });
  }

  function onChangeNoofMovers(val) {
    setNoofMovers(val);

    editHow({
      ...how,
      truck: {
        ...how.truck,
        number_man_id: val
      }
    });
  }

  function onChangeAlertImportant(val) {
    setMoveTypeAlert(val);

    editHow({
      ...how,
      truck: {
        ...how.truck,
        equipment_alert_importance: val
      }
    });
  }

  function onChangeAlert(val) {
    setMoveType(val);

    editHow({
      ...how,
      truck: {
        ...how.truck,
        equipment_alert_id: val
      }
    });
  }

  function onChangeNotes(val) {
    setNotes(val);

    editHow({
      ...how,
      equipment_note: val
    });
  }

  // function handleSubmitEditingFurniture(test) {
  //   selectedFurnitureItems.push({ id: test, value: test });
  //   setSelectedFurnitureItems(selectedFurnitureItems);

  //   editHow({
  //     ...how,
  //     Furnitureitems: selectedFurnitureItems
  //   });
  // }

  // function handleChipCloseFurniture(onClose, items, id) {
  //   const filteredArray = selectedFurnitureItems.filter(
  //     item => item.value !== items.value
  //   );
  //   setSelectedFurnitureItems(filteredArray);
  //   editHow({
  //     ...how,
  //     Furnitureitems: selectedFurnitureItems
  //   });
  //   onClose();
  // }

  // function handleSubmitEditingPackage(test) {
  //   selectedPackageItems.push({ id: test, value: test });
  //   setSelectedPackageItems(selectedPackageItems);
  //   editHow({
  //     ...how,
  //     packageitems: selectedPackageItems
  //   });
  // }

  // function handleChipClosepackage(onClose, items, id) {
  //   const filteredArray = selectedPackageItems.filter(
  //     item => item.value !== items.value
  //   );
  //   setSelectedFurnitureItems(filteredArray);

  //   editHow({
  //     ...how,
  //     Furnitureitems: selectedPackageItems
  //   });
  //   // onChipClose(!error && getSelectedEmails().length > 1);
  //   onClose();
  // }

  return (
    <ContainerHowSection>
      <KeyboardAvoidingView behavior="padding">
        <Form style={styles.form}>
          {/* <ContentWhoValues > */}
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1, marginRight: 5 }}>
              <Label
                style={{
                  paddingLeft: 5,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "bold",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  marginBottom: 3,
                  minHeight: 16
                }}
              >
                {workGroup ? "WORK GROUP" : null}
              </Label>

              <Dropdown
                value={workGroup || 0}
                fontSize={12}
                style={{
                  fontWeight:"normal",
                  fontFamily: "OpenSans-bold"
                }}
                placeholderTextColor="#cccccc"
                activeLineWidth={0}
                lineWidth={0}
                baseColor={'#cccccc'}
                placeholder="Work Group"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={[
                  {
                    value: 14,
                    label: 'OO Long Distance"'
                  },
                  {
                    value: 5,
                    label: "Test Calendar"
                  },
                  {
                    value: 9,
                    label: "Other BC Cities"
                  },
                  {
                    value: 11,
                    label: "Calgary"
                  },
                  {
                    value: 3,
                    label: "Calgary Owner Operators"
                  },
                  {
                    value: 13,
                    label: "Edmonton"
                  },
                  {
                    value: 2,
                    label: "Edmonton Owner Operators"
                  },
                  {
                    value: 7,
                    label: "Nanaimo OO"
                  },
                  {
                    value: 10,
                    label: "Vancouver"
                  },
                  {
                    value: 15,
                    label: "Vancouver OO #2"
                  },
                  {
                    value: 1,
                    label: "Vancouver Owner Operators"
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
                onChangeText={text => onChangeWorkGroup(text)}
              />
            </View>
            <View
              style={{
                flex: 1,
                marginright: 5,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              {/* <Label
                style={{
                  paddingLeft: 5,
                  marginBottom: 3,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  minHeight: 16
                }}
              >
                {truck ? "TRUCK" : null}
              </Label>
              <OutlinedTextField
                tintColor="#666666"
                baseColor={truck ? "#666666" : "#cccccc"}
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
                placeholder="Truck"
                onChangeText={text => onChangeTruck(text)}
                value={truck}
              /> */}
              <CustomInput
                activeLineWidth={0}
                baseColor={truck ? "#666666" : "#cccccc"}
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
                onChangeText={text => onChangeTruck(text)}
                inputStyle={{ height: 54, paddingRight: 10 }}
                textColor="#444444"
                styleContainer={{ height: 54 }}
                value={truck}
              />
            </View>

            <View
              style={{
                flex: 1,
                marginLeft: 5,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              <Label
                style={{
                  paddingLeft: 5,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "bold",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  marginBottom: 3,
                  minHeight: 16
                }}
              >
                {noofMovers ? "NO OF MOVERS" : ""}
              </Label>

              <Dropdown
                value={noofMovers || ""}
                fontSize={12}
                style={{
                  fontWeight:"normal",
                  fontFamily: "OpenSans-bold"
                }}
                placeholderTextColor="#cccccc"
                activeLineWidth={0}
                lineWidth={0}
                placeholder="No of Movers"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 14
                }}
                textColor="#444444"
                data={[
                  {
                    value: 1,
                    label: 1
                  },
                  {
                    value: 2,
                    label: 2
                  },
                  {
                    value: 3,
                    label: 3
                  },
                  {
                    value: 4,
                    label: 4
                  },
                  {
                    value: 5,
                    label: 5
                  },
                  {
                    value: 6,
                    label: 6
                  },
                  {
                    value: 7,
                    label: 7
                  },
                  {
                    value: 8,
                    label: 8
                  },
                  {
                    value: 9,
                    label: 9
                  }
                ]}
                inputContainerStyle={{ paddingLeft: 7 }}
                labelHeight={15}
                baseColor={'#cccccc'}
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
                onChangeText={text => onChangeNoofMovers(text)}
              />
            </View>
          </View>

          <View style={{ flexDirection: "row" }}>
            <View
              style={{
                flex: 1,
                marginRight: 5,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              {/* <Label
                style={{
                  paddingLeft: 5,
                  marginBottom: 3,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  minHeight: 16
                }}
              >
                {moveType ? "HOW ALERT" : null}
              </Label>
              <OutlinedTextField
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
                placeholder="How Alert"
                onChangeText={text => onChangeAlert(text)}
                value={moveType}
              /> */}
              <CustomInput
                activeLineWidth={0}
                baseColor={moveType ? "#666666" : "#cccccc"}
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
                label="HOW ALERT"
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
                value={moveType}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 5 }}>
              <Label
                style={{
                  paddingLeft: 5,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "bold",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  marginBottom: 3,
                  minHeight: 16
                }}
              >
                {moveTypeAlert ? "ALERT STATUS" : null}
              </Label>

              <Dropdown
                value={moveTypeAlert || ""}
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
                  borderWidth: 0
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
                onChangeText={text => onChangeAlertImportant(text)}
              />
            </View>
          </View>
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 2, marginRight: 0 }}>
              {/* <Label
                style={{
                  paddingLeft: 5,
                  marginBottom: 3,
                  color: "#666666",
                  fontSize: 12,
                  fontWeight: "600",
                  fontFamily: "OpenSans-bold",
                  width: "100%",
                  minHeight: 16
                }}
              >
                {notes ? "NOTES" : null}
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

          <View
            style={{
              flexDirection: "row",
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
              paddingBottom: 10,
              paddingTop: 10,
              marginBottom: 5
            }}
          >
            <Image style={{ width: 15, height: 15 }} source={groupImage} />
            <Text style={{ paddingLeft: 10, fontSize: 14, fontWeight: "600" }}>
              HELPERS
            </Text>
          </View>
          <CrewList ItemList={how?.truck?.truck?.mover_display_name} />
        </Form>
      </KeyboardAvoidingView>
    </ContainerHowSection>
  );
}
