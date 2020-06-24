/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { Icon, View, Button } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { Dimensions, Image, TextInput } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  changeBooked,
  changeOpenBooked,
  cleanBooked,
  searchBooked
} from "../../../actions/Moves/headerAction";

const IconImage = require("../../../images/logo.png");

function BookedHeader({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const {
    booked,
    openBooked,
    booker,
    crewmember,
    unconfirmeby,
    truck,
    cancelledmoves,
    operationssflag
  } = useSelector(state => state.headerReducer);

  const dispatch = useDispatch();

  function onChangeText(text) {
    dispatch(changeBooked(text));
  }

  function openSearch(statusOpen) {
    dispatch(changeOpenBooked(statusOpen));
  }

  function closedSearch(statusOpen) {
    dispatch(changeOpenBooked(statusOpen));
    dispatch(cleanBooked());
  }

  function search() {
    dispatch(
      searchBooked(
        booked,
        booker,
        crewmember,
        unconfirmeby,
        truck,
        cancelledmoves,
        operationssflag
      )
    );
  }

  return (
    <View
      style={{
        height: 30,
        marginLeft: -16,
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row"
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        {openBooked ? (
          <Button transparent onPress={() => closedSearch(false)}>
            <FontAwesome5 name="arrow-left" size={20} color="#aaaaaa" />
          </Button>
        ) : (
          <Button transparent onPress={() => navigation.openDrawer()}>
            <Icon name="md-menu" size={26} style={{ color: "gray" }} />
          </Button>
        )}
      </View>

      <View style={{ flex: 5, justifyContent: "center", alignItems: "center" }}>
        {openBooked ? (
          <TextInput
            style={{
              width: "100%",
              height: 40,
              borderColor: "#ccc",
              borderWidth: 1,
              borderRadius: 100,
              paddingLeft: 15
            }}
            placeholderTextColor="#444"
            onChangeText={text => onChangeText(text)}
            value={booked}
            placeholder="Search by name, ID, email, phone"
          />
        ) : (
          <Image
            source={IconImage}
            style={{
              width: 138,
              height: 30,
              resizeMode: "contain"
            }}
          />
        )}
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        {openBooked ? (
          <Button
            transparent
            style={{
              width: 40,
              height: 40,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#4285f4",
              borderRadius: 20
            }}
            onPress={search}
          >
            <FontAwesome5 name="search" size={20} color="#fff" />
          </Button>
        ) : (
          <Button transparent onPress={() => openSearch(true)}>
            <FontAwesome5 name="search" size={20} color="#aaaaaa" />
          </Button>
        )}
      </View>
    </View>
  );
}

export default BookedHeader;
