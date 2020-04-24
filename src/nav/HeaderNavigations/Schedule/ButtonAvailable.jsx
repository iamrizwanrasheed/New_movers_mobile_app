/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  TouchableWithoutFeedback,
  Animated,
  Easing,
  Platform
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { Icon } from "native-base";

// ...

const styles = StyleSheet.create({
  // ...
  icon_container: {
    margin: 16,
    alignItems: "center",
    justifyContent: "center"
  }
});

function IconToggle({ size, name, color, onPress }) {
  const [max_opacity] = useState(0.12);
  const [scale_value] = useState(new Animated.Value(0.01));
  const [opacity_value] = useState(new Animated.Value(0.12));
  const [color_state, set_color] = useState(color);

  useEffect(() => {
    if (color !== color_state) {
      set_color(color);
    }
  }, [color]);

  function onPressedIn() {
    Animated.timing(scale_value, {
      toValue: 1,
      duration: 225,
      easing: Easing.bezier(0.0, 0.0, 0.2, 1),
      useNativeDriver: Platform.OS === "android"
    }).start();
  }

  function onPressedOut() {
    Animated.timing(opacity_value, {
      toValue: 0,
      useNativeDriver: Platform.OS === "android"
    }).start(() => {
      scale_value.setValue(0.01);
      opacity_value.setValue(max_opacity);
    });
  }

  function renderRippleView(
    scale_value_locale,
    opacity_value_locale,
    size_local,
    color_local
  ) {
    const ripple_size = size_local * 2;

    return (
      <Animated.View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: ripple_size,
          height: ripple_size,
          borderRadius: ripple_size / 2,
          transform: [{ scale: scale_value_locale }],
          opacity: opacity_value_locale,
          backgroundColor: color_local
        }}
      />
    );
  }

  const container_size = size * 2;
  const icon_container = { width: container_size, height: container_size };

  return (
    <TouchableWithoutFeedback
      onPressIn={onPressedIn}
      onPressOut={onPressedOut}
      onPress={onPress}
    >
      <View style={[styles.icon_container, icon_container]}>
        {renderRippleView(scale_value, opacity_value, size, color_state)}
        <View>
          {name === "md-calendar" ? (
            <Icon name={name} style={{ color: "gray", fontSize: 25 }} />
          ) : (
            <FontAwesome5 name={name} size={size} color={color_state} />
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

export default IconToggle;
