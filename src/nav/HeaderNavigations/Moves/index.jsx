/* eslint-disable camelcase */
/* eslint-disable radix */
import React, { useState } from "react";
import { Text, Icon, View, Button } from "native-base";

import { Image, Dimensions, Platform } from "react-native";

const app = require("../../../../app.json");
const IconImage = require("../../../images/logo.png");

function MovesHeaderTitle({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);

  // const [margin_for_logo, set_margin_for_logo] = useState(
  //   parseInt(screenWidth) * 0.13
  // );

  // Dimensions.addEventListener("change", dimensions => {
  //   if (dimensions.window) {
  //     const { width, height } = dimensions.window;
  //     const screenWidthDimensions = Math.round(width);
  //     const screenHeightDimensions = Math.round(height);

  //     if (screenWidthDimensions > screenHeightDimensions) {
  //       set_margin_for_logo(screenWidthDimensions * 0.25);
  //     } else {
  //       set_margin_for_logo(screenWidthDimensions * 0.14);
  //     }
  //   }
  // });

  return (
    <View
      style={{
        height: 30,
        // backgroundColor: "#faa",
        // marginLeft: Platform.OS === "ios" ? 0 : margin_for_logo
        marginLeft: -16,
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row"
      }}
    >
      <View
        style={{
          // flexDirection: "row",
          // justifyContent: "center",
          // alignItems: "center",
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
