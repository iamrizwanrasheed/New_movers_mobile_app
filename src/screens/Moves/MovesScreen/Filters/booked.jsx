import React from "react";
import { Label } from "native-base";
import { Dropdown } from "react-native-material-dropdown";
import { useDispatch, useSelector } from "react-redux";
import { TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import {Colors} from '../../../../constants/colors.js';

import {
  filterBooked,
  searchBooked
} from "../../../../actions/Moves/headerAction";

import styles from "./stylesNative";

const BookedFilter = () => {
  const {
    booked, // this is the input text
    booker,
    crewMember,
    unconfirmedBy,
    truck,
    cancelledMoves,
    operationsFlag,
    staffAndMovers,
    truckBooked
  } = useSelector(state => state.headerReducer);

  const dispatch = useDispatch();

  function onChange(name, value) {
    dispatch(filterBooked({ name, value }));
    dispatch(
      searchBooked({
        booked, // this is the input text
        booker: name === "booker" ? value : booker,
        crewMember: name === "crewMember" ? value : crewMember,
        unconfirmedBy: name === "unconfirmedBy" ? value : unconfirmedBy,
        truck: name === "truck" ? value : truck,
        cancelledMoves: name === "cancelledMoves" ? value : cancelledMoves,
        operationsFlag: name === "operationsFlag" ? value : operationsFlag
      })
    );
  }

  return (
    <View style={styles.containerBooked}>
      <View
        style={{
          // flex: 1,
          flexDirection: "row"
        }}
      >
        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            CREW MEMBER
          </Label>

          <Dropdown
            value={crewMember || ""}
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
            data={
              staffAndMovers
                ? staffAndMovers.map(staff => ({
                    label: staff[0],
                    value: staff[1]
                  }))
                : []
            }
            inputContainerStyle={{ paddingLeft: 7 }}
            labelHeight={15}
            pickerStyle={{
              borderBottomColor: "transparent",
              paddingLeft: 8,
              borderWidth: 0
            }}
            dropdownOffset={{ top: 0, left: 20 }}
            containerStyle={styles.containerStyleDropDown}
            onChangeText={text => onChange("crewMember", text)}
          />
        </View>

        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <View style={{ marginTop: 5 }}>
            <TouchableOpacity
              onPress={() => onChange("operationsFlag", !operationsFlag)}
              style={{
                justifyContent: "center",
                paddingLeft: 5
              }}
            >
              <View
                style={{
                  flexDirection: "row"
                }}
              >
                <FontAwesome5
                  name="flag"
                  size={20}
                  color={operationsFlag ? "#4285f4" : "#888"}
                  style={{ paddingTop: 5 }}
                />
                <Label
                  numberOfLines={1}
                  style={{
                    ...styles.labelCheckbox,
                    paddingLeft: 5
                  }}
                >
                  OPERATIONS FLAG
                </Label>
              </View>
            </TouchableOpacity>
          </View>

          <View style={{ flex: 1, justifyContent: "center", marginTop: 20 }}>
            <TouchableOpacity
              onPress={() => onChange("cancelledMoves", !cancelledMoves)}
              style={{
                justifyContent: "center"
              }}
            >
              <View
                style={{
                  flexDirection: "row"
                }}
              >
                <FontAwesome5
                  name={cancelledMoves ? "check-square" : "square"}
                  size={20}
                  color={cancelledMoves ? "#4285f4" : "#888"}
                  style={{ paddingTop: 5 }}
                  solid={cancelledMoves}
                />

                <Label
                  numberOfLines={1}
                  style={{
                    ...styles.labelCheckbox,
                    paddingLeft: 5
                  }}
                >
                  CANCELLED MOVES
                </Label>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View
        style={{
          marginTop: 20,
          flexDirection: "row"
        }}
      >
        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            UNCONFIRMED BY
          </Label>
          <Dropdown
            value={unconfirmedBy || ""}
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
            onChangeText={text => onChange("unconfirmedBy", text)}
          />
        </View>

        <View style={{ flex: 1, paddingRight: 5, paddingLeft: 5 }}>
          <Label numberOfLines={1} style={styles.labelDropdown}>
            TRUCK
          </Label>
          <Dropdown
            value={truck || ""}
            fontSize={14}
            activeLineWidth={0}
            lineWidth={0}
            placeholder="Truck"
            placeholderStyle={{
              color: "#cccccc",
              fontFamily: "OpenSans-bold",
              fontSize: 14
            }}
            textColor="#444444"
            data={truckBooked || []}
            inputContainerStyle={{ paddingLeft: 7 }}
            labelHeight={15}
            pickerStyle={{
              borderBottomColor: "transparent",
              paddingLeft: 8,
              borderWidth: 0
            }}
            dropdownOffset={{ top: 0, left: 20 }}
            containerStyle={styles.containerStyleDropDown}
            onChangeText={text => onChange("Truck", text)}
          />
        </View>
      </View>
    </View>
  );
};

export default BookedFilter;
