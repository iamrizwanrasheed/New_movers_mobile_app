/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { Text, View, Button } from "native-base";
import moment from "moment";
import { FontAwesome5 } from "@expo/vector-icons";

import { Dimensions } from "react-native";

import { getFormattedClientName } from "../../../utils/helperFunction";
import debounce from "./debounce";

function MovesDetailsHeaderTitle({ route, navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);
  return (
    <View
      style={{
        height: 30,
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row",
        alignItems: "center"
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 10
        }}
      >
        <Button transparent onPress={() => navigation.goBack()}>
          <FontAwesome5 solid name="arrow-left" size={20} color="#aaaaaa" />
        </Button>

        <Text
          style={{
            marginLeft: 6,
            color: "#666666",
            fontWeight: "600",
            fontSize: 20,
            fontFamily: "OpenSans-bold",
            textTransform: "capitalize"
          }}
        >
          {`${getFormattedClientName(route?.params?.clientName)}`}
        </Text>
      </View>

      <Text
        style={{
          color: "#888888",
          fontWeight: "600",
          marginLeft: 20,
          fontSize: 14,
          fontFamily: "OpenSans-bold"
        }}
      >
        {moment.utc(route?.params?.moveTime).format("MMM D h:mma")}
      </Text>
    </View>
  );
}

function HeaderLeftMoveDetails({ navigation }) {
  const debouncer = debounce(() => {
    navigation.goBack();
  }, 1500);

  return (
    <Button transparent onPress={debouncer}>
      <Text style={{ marginLeft: 10 }}>
        <FontAwesome5 solid name="arrow-left" size={20} color="#aaaaaa" />
      </Text>
    </Button>
  );
}

export { MovesDetailsHeaderTitle, HeaderLeftMoveDetails };
