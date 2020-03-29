import React from "react";
import { Text, View } from "native-base";

import styles from "./stylesNative";

function NoMoves() {
  return (
    <View style={styles.emptyListContainer}>
      <Text style={styles.emptyListMessage}>
        There are no moves assigned to you!
      </Text>
    </View>
  );
}

export default NoMoves;
