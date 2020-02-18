import React from "react";

import { Text, Badge } from "native-base";

import styles from "../stylesNative";

function RenderBadge(item, importance) {
  // console.log(item);
  if (importance === "text_danger") {
    return (
      <Badge
        key={item}
        style={[styles.badgeContainer, { backgroundColor: "#ea4335" }]}
      >
        <Text style={styles.badgeText}>{item}</Text>
      </Badge>
    );
  }

  if (importance === "text_warning") {
    return (
      <Badge
        key={item}
        style={[styles.badgeContainer, { backgroundColor: "#fbbc05" }]}
      >
        <Text style={styles.badgeText}>{item}</Text>
      </Badge>
    );
  }

  if (importance === "text_success") {
    return (
      <Badge key={item} success style={styles.badgeContainer}>
        <Text style={styles.badgeText}>{item}</Text>
      </Badge>
    );
  } else {
    return (
      <Badge
        key={item}
        style={[styles.badgeContainer, { backgroundColor: "#cecece" }]}
      >
        <Text style={[styles.badgeText, { color: "black" }]}>{item}</Text>
      </Badge>
    );
  }
}

export default RenderBadge;
