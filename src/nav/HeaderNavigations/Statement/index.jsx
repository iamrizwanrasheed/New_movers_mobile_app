import React from "react";
import { Button, Text, View, Icon } from "native-base";

import { Dimensions } from "react-native";
import styles from "./stylesNative";
import { useNavigation } from "@react-navigation/native";

const app = require("../../../../app.json");

function StatementHeaderTitle() {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const navigation = useNavigation();

  return (
    <View
      style={{
        marginLeft: -16,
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
  );
}

export default StatementHeaderTitle;
