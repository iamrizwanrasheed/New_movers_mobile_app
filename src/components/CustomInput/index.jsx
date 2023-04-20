import React, { useState, useEffect, useRef } from "react";
import { Animated, View, TextInput } from "react-native";
import { Colors } from "../../constants/colors";

import styles from "./stylesNative";

function CustomInput({
  // activeLineWidth,
  baseColor,
  // borderColor,
  borderRadius = 0,
  containerStyle = {},
  focusColorLabel = Colors.blue4,
  fontSizeLabel = 14,
  fontSizeInput = 14,
  label,
  // labelOffset,
  labelTextStyle,
  // lineWidth,
  onChangeText,
  onBlur,
  blurOnSubmit = false,
  inputStyle,
  textColor,
  value,
  multiline,
  textAlignVertical
}) {
  const [valueState, setValueState] = useState("");

  const top = useRef(new Animated.Value(17)).current;
  const fontSizeAnimation = useRef(new Animated.Value(fontSizeLabel)).current;
  const [colorLabelFont, setColorLabelFont] = useState(baseColor || Colors.blue4);
  const [marginLeftLabel, setMarginLeftLabel] = useState(true);

  function onChangeTextLocal(val) {
    setValueState(val);
    onChangeText(val);
  }

  const handleFocus = () => {
    setColorLabelFont(focusColorLabel);
    setMarginLeftLabel(false);
    Animated.parallel([
      Animated.timing(top, {
        toValue: -20,
        useNativeDriver: false,
        duration: 250
      }),
      Animated.timing(fontSizeAnimation, {
        toValue: 12,
        useNativeDriver: false,
        duration: 250
      })
    ]).start();
  };

  const handleBlur = val => {
    if (valueState === "") {
      setColorLabelFont(baseColor);
      setMarginLeftLabel(true);
      Animated.parallel([
        Animated.timing(top, {
          toValue: 17,
          useNativeDriver: false,
          duration: 250
        }),
        Animated.timing(fontSizeAnimation, {
          toValue: fontSizeLabel,
          useNativeDriver: false,
          duration: 250
        })
      ]).start();
    }

    if (onBlur) {
      onBlur(val);
    }
  };

  useEffect(() => {
    if (value !== "") {
      setColorLabelFont(focusColorLabel);
      setMarginLeftLabel(false);
      Animated.parallel([
        Animated.timing(top, {
          toValue: -20,
          useNativeDriver: false,
          duration: 250
        }),
        Animated.timing(fontSizeAnimation, {
          toValue: 12,
          useNativeDriver: false,
          duration: 250
        })
      ]).start();
    } else {
      Animated.timing(top, {
        toValue: 17,
        useNativeDriver: false,
        duration: 250
      }).start();
    }
    setValueState(value);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      if (value !== valueState) {
        setValueState(value);
      }
    }, 2000);
  }, [value]);

  return (
    <View style={[containerStyle, styles.container, { borderRadius }]}>
      <View
        style={{
          width: "100%",
          backgroundColor: Colors.white,
          shadowColor: "#000",
          borderRadius: 4
        }}
      >
        <Animated.Text
          style={{
            ...labelTextStyle,
            position: "absolute",
            left: 0,
            top,
            fontSize: fontSizeAnimation,
            color: colorLabelFont,
            zIndex: 10,
            paddingLeft: marginLeftLabel ? 10 : 0,
            textTransform: marginLeftLabel ? "capitalize" : "uppercase",
            fontWeight: marginLeftLabel ? "normal" : "bold",
            paddingTop: marginLeftLabel ? 1.5 : 0
          }}
        >
          {label}
        </Animated.Text>

        <TextInput
          value={valueState}
          style={{
            width: "100%",
            height: 56,
            fontSize: fontSizeInput,
            color: textColor || Colors.blue6,
            paddingLeft: 16,
            fontFamily: "OpenSans-bold",
            fontWeight: "normal",
            ...inputStyle,
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
          blurOnSubmit={blurOnSubmit}
          onChangeText={onChangeTextLocal}
          multiline={!!multiline}
          textAlignVertical={textAlignVertical}
        />
      </View>
    </View>
  );
}

export default CustomInput;
