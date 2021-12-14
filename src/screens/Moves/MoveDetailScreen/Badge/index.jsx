import React from "react";

import { Text, Badge } from "native-base";

import styles from "../stylesNative";

function RenderBadge(item, importance) {
  if (importance === "text_danger") {
    return (
      <Badge
        key={item}
        style={[
          styles.badgeContainer,
          { borderColor: "#ea4335", borderWidth: 2 }
        ]}
      >
        <Text style={styles.badgeText}>{item}</Text>
      </Badge>
    );
  }

  if (importance === "text_warning") {
    return (
      <Badge
        key={item}
        style={[
          styles.badgeContainer,
          { borderColor: "#fbbc05", borderWidth: 2 }
        ]}
      >
        <Text style={styles.badgeText}>{item}</Text>
      </Badge>
    );
  }

  if (importance === "text_success") {
    return (
      <Badge
        key={item}
        style={[
          styles.badgeContainer,
          { borderColor: "#27ae60", borderWidth: 2 }
        ]}
      >
        <Text style={styles.badgeText}>{item}</Text>
      </Badge>
    );
  }

  return (
    <Badge
      key={item}
      style={[
        styles.badgeContainer,
        { borderColor: "#cecece", borderWidth: 2 }
      ]}
    >
      <Text style={[styles.badgeText, { color: "black" }]}>{item}</Text>
    </Badge>
  );
}

export default RenderBadge;
