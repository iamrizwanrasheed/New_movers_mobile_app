import React from "react";
import { Text, Icon, View, Button } from "native-base";

import { Image } from "react-native";

const app = require("../../../../app.json");
const IconImage = require("../../../images/logo.png");

function MovesHeaderTitle({ navigation }) {
  return (
    <View
      style={{
        height: 30,
        // backgroundColor: "#faa",
        marginLeft: 60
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

function MovesHeaderRight({ navigation }) {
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
