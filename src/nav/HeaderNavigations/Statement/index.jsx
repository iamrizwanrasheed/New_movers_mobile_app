import React from "react";
import { Body, Button, Text, View, Icon } from "native-base";

import { Image } from "react-native";
import styles from "./stylesNative";

const app = require("../../../../app.json");
const IconImage = require("../../../images/icon.png");

function StatementHeaderTitle({ navigation }) {
  return (
    <Body style={styles.headerTitleBody}>
      <Image style={styles.headerTitleBodyImage} source={IconImage} />
      <Text style={styles.headerTitleBodyText}>Statement</Text>
    </Body>
  );
}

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
