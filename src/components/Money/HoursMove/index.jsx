import React from "react";
import { View, Text } from "native-base";

import styles from "./stylesNative";

const HoursMove = ({ data }) => (
  <View style={styles.container}>
    <Text style={styles.label}>
      Travel:
      {data.travel}
      hr
    </Text>
  </View>
);

export default HoursMove;
