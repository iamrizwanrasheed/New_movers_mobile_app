/* eslint-disable no-unused-vars */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React from "react";

import { Text, View, Button, Icon } from "native-base";
import { Dimensions, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

const app = require("../../../../app.json");

function ProfileHeaderTitle() {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const navigation = useNavigation();

  // const [margin_for_title, set_margin_for_title] = useState(
  //   Platform.OS === "ios"
  //     ? parseInt(screenWidth) * 0.01
  //     : parseInt(screenWidth) * 0.2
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
  //           : screenWidthDimensions * 0.2
  //       );
  //     }
  //   }
  // });

  return (
    <View
      style={{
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
        <Text
          style={{
            fontSize: 20,
            color: "gray",
            fontWeight: "bold"
          }}
        >
          Profile
        </Text>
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

function ProfileHeaderLeft() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button transparent onPress={() => navigation.openDrawer()}>
        <Icon name="md-menu" size={26} style={{ color: "gray" }} />
      </Button>
    </View>
  );
}

export { ProfileHeaderTitle, ProfileHeaderLeft };
