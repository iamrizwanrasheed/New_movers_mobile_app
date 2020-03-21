/* eslint-disable no-unused-vars */
/* eslint-disable radix */
/* eslint-disable camelcase */
import React, { useState } from "react";
// import { Ionicons } from "@expo/vector-icons"; // Ionicons,
import { Text, View, Button, Icon } from "native-base";
import { Dimensions, Platform } from "react-native";

function ProfileHeaderTitle() {
  const screenWidth = Math.round(Dimensions.get("window").width);

  const [margin_for_title, set_margin_for_title] = useState(
    Platform.OS === "ios"
      ? parseInt(screenWidth) * 0.01
      : parseInt(screenWidth) * 0.2
  );

  Dimensions.addEventListener("change", dimensions => {
    if (dimensions.window) {
      const { width, height } = dimensions.window;
      const screenWidthDimensions = Math.round(width);
      const screenHeightDimensions = Math.round(height);
      if (screenWidthDimensions > screenHeightDimensions) {
        set_margin_for_title(screenWidthDimensions * 0.25);
      } else {
        set_margin_for_title(
          Platform.OS === "ios"
            ? screenWidthDimensions * 0.01
            : screenWidthDimensions * 0.2
        );
      }
    }
  });
  return (
    <View>
      <Text
        style={{
          fontSize: 20,
          color: "gray",
          fontWeight: "bold",
          alignSelf: "flex-start",
          marginLeft: margin_for_title
        }}
      >
        Profile
      </Text>
    </View>
  );
}

function ProfileHeaderLeft({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Button transparent onPress={() => navigation.openDrawer()}>
        <Icon name="md-menu" size={26} style={{ color: "gray" }} />
      </Button>
    </View>
    //   <View>
    //   <Button transparent onPress={() => navigation.navigate("Moves")}>
    //     <Text
    //       style={{
    //         fontSize: 20,
    //         color: "gray"
    //       }}
    //     >
    //       <Ionicons name="ios-arrow-round-back" size={30} color="gray" />
    //     </Text>
    //   </Button>
    // </View>
  );
}

export { ProfileHeaderTitle, ProfileHeaderLeft };
