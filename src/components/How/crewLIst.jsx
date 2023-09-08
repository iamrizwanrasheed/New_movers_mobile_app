import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import styles from "./stylesNative";
import { Colors } from "../../constants/colors";

const manImage = require("../../images/man.png");

export default function CrewList({ ItemList }) {
  // eslint-disable-next-line no-unused-vars
  const [roomDetailes, setRoomDetailes] = useState({});

  useEffect(() => {
    setRoomDetailes(ItemList);
  }, [ItemList]);

  return (
    <View style={styles.item}>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
          <View style={{backgroundColor: Colors.blue2, height: 24, width: 24, borderRadius: 2}}>
            <MaterialCommunityIcons
              name={"account"}
              size={24}
              color={Colors.blue4}
            />
          </View>
          <Text style={styles.title}>{ItemList}</Text>
        </View>
      </View>
      <View style={{ flex: 1, alignItems: "flex-start" }}>
        <Text> Driver</Text>
      </View>
    </View>
  );
}
