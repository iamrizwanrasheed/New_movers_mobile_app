import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";

import styles from "./stylesNative";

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
          <Image
            style={{ width: 25, height: 25, borderRadius: 50 }}
            source={manImage}
          />
          <Text style={styles.title}>{ItemList}</Text>
        </View>
      </View>
      <View style={{ flex: 1, alignItems: "flex-start" }}>
        <Text> Driver</Text>
      </View>
    </View>
  );
}
