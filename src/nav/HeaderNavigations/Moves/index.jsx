/* eslint-disable camelcase */
/* eslint-disable radix */
import React from "react";
import { Text, Icon, View, Button } from "native-base";

import { Image, Dimensions } from "react-native";

const app = require("../../../../app.json");
const IconImage = require("../../../images/logo.png");

function MovesHeaderTitle({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);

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
        <Button transparent onPress={() => navigation.openDrawer()}>
          <Icon name="md-menu" size={26} style={{ color: "gray" }} />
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
        <Text
          style={{
            color: "#ccc",
            fontSize: 12,
            marginRight: 8
          }}
        >
          {app.expo.version}
        </Text>
      </View>
    </View>
  );
}

/** probably these lines are removed, need to test in ios to confirm  */
function MovesHeaderLeft({ navigation }) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Button transparent onPress={() => navigation.openDrawer()}>
        <Icon name="md-menu" size={26} style={{ color: "gray" }} />
      </Button>
    </View>
  );
}

function MovesHeaderRight() {
  return (
    <Text
      style={{
        color: "#ccc",
        fontSize: 12,
        marginRight: 8
      }}
    >
      {app.expo.version}
    </Text>
  );
}

export { MovesHeaderTitle, MovesHeaderLeft, MovesHeaderRight };
