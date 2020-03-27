/* eslint-disable no-unused-vars */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useState } from "react";
import { Body, Button, Text, View, Icon } from "native-base";

import { Dimensions, Platform } from "react-native"; // Image,
import styles from "./stylesNative";

const app = require("../../../../app.json");
// const IconImage = require("../../../images/icon.png");

function StatementHeaderTitle({ navigation }) {
  const screenWidth = Math.round(Dimensions.get("window").width);

  // const [margin_for_title, set_margin_for_title] = useState(
  //   Platform.OS === "ios"
  //     ? parseInt(screenWidth) * 0.01
  //     : parseInt(screenWidth) * 0.17
  // );

  // Dimensions.addEventListener("change", dimensions => {
  //   if (dimensions.window) {
  //     const { width, height } = dimensions.window;
  //     const screenWidthDimensions = Math.round(width);
  //     const screenHeightDimensions = Math.round(height);
  //     if (screenWidthDimensions > screenHeightDimensions) {
  //       set_margin_for_title(screenWidthDimensions * 0.25);
  //     } else {
  //       set_margin_for_title(
  //         Platform.OS === "ios"
  //           ? screenWidthDimensions * 0.01
  //           : screenWidthDimensions * 0.13
  //       );
  //     }
  //   }
  // });

  return (
    // <Body style={{ ...styles.headerTitleBody, marginLeft: margin_for_title }}>

    <View
      style={{
        // alignSelf: "center",
        marginLeft: -16,
        // marginRight: "auto",
        // borderColor: "red",
        // borderWidth: 2,
        // borderStyle: "solid",
        width: screenWidth,
        flexWrap: "nowrap",
        flexDirection: "row"
      }}
    >
      <View style={styles.headerLeftContainer}>
        <Button transparent onPress={() => navigation.openDrawer()}>
          <Icon
            name="md-menu"
            size={26}
            style={styles.headerLeftContainerIcon}
          />
        </Button>
      </View>
      <View style={{ flex: 5, justifyContent: "center", alignItems: "center" }}>
        <Text style={styles.headerTitleBodyText}>Statement</Text>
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
    // </Body>
  );
}

/** probably these lines are removed, need to test in ios to confirm  */

function StatementHeaderLeft({ navigation }) {
  return (
    <View style={styles.headerLeftContainer}>
      <Button transparent onPress={() => navigation.openDrawer()}>
        <Icon name="md-menu" size={26} style={styles.headerLeftContainerIcon} />
      </Button>
    </View>
  );
}

function HeaderStatementHeaderRight({ navigation }) {
  return <Text style={styles.headerRightText}>{app.expo.version}</Text>;
}

export {
  StatementHeaderTitle,
  StatementHeaderLeft,
  HeaderStatementHeaderRight
};
