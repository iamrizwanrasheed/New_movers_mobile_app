/* eslint-disable camelcase */
/* eslint-disable radix */
import React, { useState } from "react";
import { Text, Icon, View, Button } from "native-base";

import { Image, Dimensions, Platform } from "react-native";

const app = require("../../../../app.json");
const IconImage = require("../../../images/logo.png");

function MovesHeaderTitle() {
  const screenWidth = Math.round(Dimensions.get("window").width);

  const [margin_for_logo, set_margin_for_logo] = useState(
    Platform.OS === "ios"
      ? parseInt(screenWidth) * 0.01
      : parseInt(screenWidth) * 0.17
  );

  Dimensions.addEventListener("change", dimensions => {
    if (dimensions.window) {
      const { width, height } = dimensions.window;
      const screenWidthDimensions = Math.round(width);
      const screenHeightDimensions = Math.round(height);

      if (screenWidthDimensions > screenHeightDimensions) {
        set_margin_for_logo(screenWidthDimensions * 0.25);
      } else {
        const marginMul = Platform.OS === "ios" ? 0.01 : 0.17;
        set_margin_for_logo(screenWidthDimensions * marginMul);
      }
    }
  });

  return (
    <View
      style={{
        height: 30,
        // backgroundColor: "#faa",
        marginLeft: margin_for_logo
      }}
    >
      {/* {navigation.state.routes[0].index === 0 ? ( */}
      <Image
        source={IconImage}
        style={{
          width: 138,
          height: 30,
          resizeMode: "contain"
        }}
      />
      {/* ) : (
        <Text
          style={{
            fontSize: 20,
            color: "gray",
            fontWeight: "bold",
            marginLeft: 10,
            alignSelf: "flex-start"
          }}
        >
          Past Moves
        </Text>
      )} */}
    </View>
  );
}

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
