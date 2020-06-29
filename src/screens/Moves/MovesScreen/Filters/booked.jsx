import React, { useState } from "react";
import { CheckBox, Label } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { useDispatch } from "react-redux";
import { View } from "react-native";

import { filterBooked } from "../../../../actions/Moves/headerAction";

import styles from "./stylesNative";

const BookedFilter = () => {
  const [booker, changeBooker] = useState("");
  const [crewMember, changeCrewMember] = useState("");
  const [unconfirmedBy, changeUnconfirmedBy] = useState("");
  const [truck, changeTruck] = useState("");
  const [cancelledMoves, changeCancelledMoves] = useState(false);
  const [operationsFlag, changeOperationsFlag] = useState(false);

  const dispatch = useDispatch();

  function onChange(name, value) {
    if (name === "booker") {
      changeBooker(value);
    } else if (name === "crewmember") {
      changeCrewMember(value);
    } else if (name === "unconfirmeby") {
      changeUnconfirmedBy(value);
    } else if (name === "truck") {
      changeTruck(value);
    } else if (name === "cancelledmoves") {
      changeCancelledMoves(value);
    } else if (name === "operationssflag") {
      changeOperationsFlag(value);
    }

    dispatch(filterBooked({ name, value }));
  }

  return (
    <View style={styles.containerBooked}>
      <View
        style={{
          flex: 1,
          flexDirection: "row"
        }}
      >
        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            BOOKER
          </Label>

          <Dropdown
            value={booker}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="booker"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={[
              {
                value: "1",
                label: "Test1"
              },
              {
                value: "2",
                label: "Test2"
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
            containerStyle={styles.containerStyleDropDown}
            onChangeText={text => onChange("booker", text)}
          />
        </View>

        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            CREW MEMBER
          </Label>

          <Dropdown
            value={crewMember}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Crew Member"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={[
              {
                value: "1",
                label: "Test1"
              },
              {
                value: "2",
                label: "Test2"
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
            containerStyle={styles.containerStyleDropDown}
            onChangeText={text => onChange("crewmember", text)}
          />
        </View>
      </View>

      <View
        style={{
          flex: 1,
          flexDirection: "row"
        }}
      >
        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            UNCONFIRMED BY
          </Label>
          <Dropdown
            value={unconfirmedBy}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Unconfirmed By"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={[
              {
                value: "customer",
                label: "Customer"
              },
              {
                value: "crew",
                label: "Crew"
              },
              {
                value: "company",
                label: "Company"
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
            containerStyle={styles.containerStyleDropDown}
            onChangeText={text => onChange("unconfirmeby", text)}
          />
        </View>

        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            BOOKER
          </Label>

          <Dropdown
            value={truck}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="booker"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={[
              {
                value: "1",
                label: "Test1"
              },
              {
                value: "2",
                label: "Test2"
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
            containerStyle={styles.containerStyleDropDown}
            onChangeText={text => onChange("truck", text)}
          />
        </View>
      </View>

      <View style={{ flex: 0.5, flexDirection: "row" }}>
        <View style={{ flex: 1, marginLeft: 15 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center"
            }}
          >
            <CheckBox
              checked={cancelledMoves}
              onPress={() => onChange("cancelledmoves", !cancelledMoves)}
              style={{
                borderColor: cancelledMoves ? "#4285f4" : "#888",
                backgroundColor: cancelledMoves ? "#4285f4" : "#fff",
                borderWidth: 2,
                borderRadius: 5
              }}
              color="#4285f4"
            />
            <Label numberOfLines={1} style={styles.labelCheckbox}>
              Cancelled Moves
            </Label>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <CheckBox
              checked={operationsFlag}
              onPress={() => onChange("operationssflag", !operationsFlag)}
              style={{
                borderColor: operationsFlag ? "#4285f4" : "#888",
                backgroundColor: operationsFlag ? "#4285f4" : "#fff",
                borderWidth: 2,
                borderRadius: 5
              }}
              color="#4285f4"
            />
            <Label numberOfLines={1} style={styles.labelCheckbox}>
              Operations Flag
            </Label>
          </View>
        </View>
      </View>
    </View>
  );
};

export default BookedFilter;
