import React from "react";
import { Text, View } from "native-base";

import styles from "./stylesNative";

function NoMoves() {
  return (
    <View style={styles.emptyListContainer}>
      <Text style={styles.emptyListMessage}>No moves found!</Text>
    </View>
  );
}

export default NoMoves;
