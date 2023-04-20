/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { Text, View, Button } from "native-base";
import moment from "moment";
import { FontAwesome5 } from "@expo/vector-icons";

import { Dimensions, Pressable } from "react-native";

import { getFormattedClientName } from "../../../utils/helperFunction";
import { Colors } from "../../../constants/colors";
import debounce from "./debounce";

function MovesDetailsHeaderTitle({ route, navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);
  return (
    <View
      style={{
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row",
        alignItems: "center",
        marginLeft: -16
      }}
    >
      <Pressable style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        maxWidth: 56,
        height: 56
      }}
      onPress={() => navigation.goBack()}>
        <FontAwesome5 name="arrow-left" size={20} color= {Colors.blue2} />
      </Pressable>
      {/*<View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 10
        }}
      >*/}
        
        {/*<Button transparent onPress={() => navigation.goBack()}>
          <FontAwesome5 solid name="arrow-left" size={20} color={Colors.blue3} />
        </Button>*/}
      <View style={{flexDirection: "column", alignItems: "flex-start"}}>
        <Text
          style={{
            color: Colors.white,
            fontWeight: "600",
            fontSize: 20,
            fontFamily: "OpenSans-bold",
            textTransform: "capitalize"
          }}
        >
          {`${getFormattedClientName(route?.params?.clientName)}`}
        </Text>
        <Text
          style={{
            color: Colors.blue2,
            fontWeight: "600",
            fontSize: 14,
            fontFamily: "OpenSans-bold"
          }}
        >
          {moment.utc(route?.params?.moveTime).format("MMM D h:mma")}
        </Text>
      </View>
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
