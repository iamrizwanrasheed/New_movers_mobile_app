import React from "react";
import { Text, View } from "native-base";

// import { EmptyListContainer, EmptyListMessage } from "./styles";
import styles from "./stylesNative";

const NoMoves = () => {
  return (
    <View style={styles.emptyListContainer}>
      <Text style={styles.emptyListMessage}>
        There are no moves assigned to you!
      </Text>
    </View>
  );
};

export default NoMoves;
