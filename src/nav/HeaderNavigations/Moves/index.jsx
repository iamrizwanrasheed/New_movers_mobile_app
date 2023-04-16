/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { Icon, View, Button } from "native-base";
import { FontAwesome5 } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { Image, Dimensions } from "react-native";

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
    let headerType = "";
    let estimatorIds = [];

    if (route?.state?.routes[1]?.state?.index === 0) {
      headerType = "lead";
      estimatorIds = moves.data
        .map(move => move.estimator_id)
        .filter(move => move);
      dispatch(estimatorIdsActions(estimatorIds));
    } else if (route?.state?.routes[1]?.state?.index === 1) {
      headerType = "booked";
    } else if (route?.state?.routes[1]?.state?.index === 2) {
      headerType = "complete";
    } else {
      headerType = "lead";
      estimatorIds = moves.data
        .map(move => move.estimator_id)
        .filter(move => move);
      // console.log("estimatorIds", estimatorIds);
      dispatch(estimatorIdsActions(estimatorIds));
    }

    dispatch(changeSearchType(headerType));

    // navigation.navigate("SearchMove");
  }

  return (
    <View
      style={{
        height: 30,
        marginLeft: -16,
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row",
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Button transparent onPress={() => navigation.openDrawer()}>
          <Icon name="md-menu" size={26} style={{ color: Colors.blue2 }} />
        </Button>
      </View>

      <View style={{ flex: 5, justifyContent: "center", alignItems: "center" }}>
        <Image
          source={IconImage}
          style={{
            width: 138,
            height: 30,
            resizeMode: "contain"
          }}
        />
      </View>

      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Button transparent onPress={() => searchItem()}>
          <FontAwesome5 name="search" size={20} color= {Colors.blue2} />
        </Button>
      </View>
    </View>
  );
}

export default MovesHeaderTitle;
