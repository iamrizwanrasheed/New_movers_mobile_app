/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { Icon, View, Button } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { Dimensions, Image, TextInput } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  changeLead,
  changeOpenLead,
  cleanLead,
  searchLead
} from "../../../actions/Moves/headerAction";

const IconImage = require("../../../images/logo.png");

function LeadHeader({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const { lead, openLead, estimator, quote, salesflag } = useSelector(
    state => state.headerReducer
  );

  const dispatch = useDispatch();

  function onChangeText(text) {
    dispatch(changeLead(text));
  }

  function openSearch(statusOpen) {
    dispatch(changeOpenLead(statusOpen));
  }

  function closedSearch(statusOpen) {
    dispatch(changeOpenLead(statusOpen));
    dispatch(cleanLead());
  }

  function search() {
    dispatch(searchLead(lead, estimator, quote, salesflag));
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
        {openLead ? (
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
        {openLead ? (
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
            value={lead}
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
        {openLead ? (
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

export default LeadHeader;
