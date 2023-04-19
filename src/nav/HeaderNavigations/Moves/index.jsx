/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { Icon, View, Button, Text } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { Image, Dimensions, Pressable } from "react-native";
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';

import {
  changeSearchType,
  estimatorIdsActions
} from "../../../actions/Moves/headerAction";
import { useNavigation } from "@react-navigation/core";
import {Colors} from '../../../constants/colors.js';

const IconImage = require("../../../images/logo.png");

function MovesHeaderTitle({ route }) {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const moves = useSelector(state => state.leadsMoves);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  function searchItem() {
    const parentRouteName = getFocusedRouteNameFromRoute(route) ?? "Moves";
    const childRouteName = getFocusedRouteNameFromRoute(parentRouteName) ?? "blank";
    console.log("routeName:" + parentRouteName + childRouteName);

    let headerType = "";
    let estimatorIds = [];

    switch (childRouteName) {
      case "lead":
        headerType = "lead";
        estimatorIds = moves.data
        .map(move => move.estimator_id)
        .filter(move => move);
        dispatch(estimatorIdsActions(estimatorIds));
        return (console.log("Leads"))
      case "booked":
        headerType = "booked";
        return (console.log("Booked"))
      case "Complete":
        headerType = "complete";
        return (console.log("Complete"))
    }


    // if (route?.state?.routes[1]?.state?.index === 0) {
    //   headerType = "lead";
    //   estimatorIds = moves.data
    //     .map(move => move.estimator_id)
    //     .filter(move => move);
    //   dispatch(estimatorIdsActions(estimatorIds));
    // } else if (route?.state?.routes[1]?.state?.index === 1) {
    //   headerType = "booked";
    // } else if (route?.state?.routes[1]?.state?.index === 2) {
    //   headerType = "complete";
    // } else {

    //   headerType = "lead";
    //   estimatorIds = moves.data
    //     .map(move => move.estimator_id)
    //     .filter(move => move);
    //   dispatch(estimatorIdsActions(estimatorIds));
    // }

    dispatch(changeSearchType(headerType));

    // navigation.navigate("SearchMove");
  }

  return (
    <View
      style={{
        height: 56,
        marginLeft: -16,
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center"
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          height: 56,
          width: 56,
          maxWidth: 56
        }}
      >
        <Pressable style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          width: 56,
          height: 56
        }}
        onPress={() => navigation.openDrawer()}>
          <Icon name="md-menu" size={26} style={{ color: Colors.white }} />
        </Pressable>
        {/*<Button transparent onPress={() => navigation.openDrawer()}>
          <Icon name="md-menu" size={26} style={{ color: Colors.blue2 }} />
        </Button>*/}
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}>
        <Text
          style={{
            color: Colors.white,
            fontWeight: "600",
            fontSize: 20,
            fontFamily: "OpenSans-bold",
            textTransform: "capitalize"
          }}
        >
          Moves
        </Text>
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          height: 56,
          width: 56,
          maxWidth: 56
        }}
      >
        <Pressable style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          width: 56,
          height: 56
        }}
        onPress={() => searchItem()}>
          <FontAwesome5 name="search" size={20} color= {Colors.white} />
        </Pressable>
      </View>
    </View>
  );
}

export default MovesHeaderTitle;
