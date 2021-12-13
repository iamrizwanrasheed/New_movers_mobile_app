//import liraries
import React, { useMemo } from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import { AssetsSelector } from "expo-images-picker";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";
// create a component
const MultiImagePicker = ({ setImages, images, onClose, closeActionSheet }) => {
  const onSuccess = (data: any) => {
    let array = [];
    data?.map(item => {
      let obj = {
        image_url: item?.uri
      };
      array.push(obj);
    });
    setImages([...images, ...array]);
    onClose?.close();
    closeActionSheet();
  };

  const widgetErrors = useMemo(
    () => ({
      errorTextColor: "#444444",
      errorMessages: {
        hasErrorWithPermissions: "Please Allow media gallery permissions.",
        hasErrorWithLoading: "There was an error while loading images.",
        hasErrorWithResizing: "There was an error while loading images.",
        hasNoAssets: "No images found."
      }
    }),
    []
  );

  const widgetSettings = useMemo(
    () => ({
      getImageMetaData: false, // true might perform slower results but gives meta data and absolute path for ios users
      initialLoad: 100,
      minSelection: 1,
      maxSelection: 10,
      portraitCols: 4,
      landscapeCols: 4
    }),
    []
  );
  const _textStyle = {
    color: "white",
    fontFamily: "OpenSans-bold",
    fontWeight: "600",
    fontWeight: "bold"
  };

  const _buttonStyle = {
    backgroundColor: "#4285f4",
    borderRadius: 5
  };

  const widgetNavigator = useMemo(
    () => ({
      Texts: {
        finish: "Upload",
        back: "Cancel",
        selected: "selected"
      },
      midTextColor: "#444444",
      minSelection: 1,
      buttonTextStyle: _textStyle,
      buttonStyle: _buttonStyle,
      onBack: () => {
        onClose?.close();
        closeActionSheet();
      },
      onSuccess: (e: any) => onSuccess(e)
    }),
    []
  );

  const widgetStyles = useMemo(
    () => ({
      margin: 2,
      bgColor: "white",
      spinnerColor: "#444444",
      widgetWidth: 99,
      videoIcon: {
        Component: Ionicons,
        iconName: "ios-videocam",
        color: "tomato",
        size: 20
      },
      selectedIcon: {
        Component: Ionicons,
        iconName: "ios-checkmark-circle-outline",
        color: "#fff",
        bg: "#44444470",
        size: 26
      }
    }),
    []
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.container}>
          <AssetsSelector
            Settings={widgetSettings}
            Errors={widgetErrors}
            Styles={widgetStyles}
            Navigator={widgetNavigator}
            // Resize={widgetResize} know how to use first , perform slower results.
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});

//make this component available to the app
export { MultiImagePicker };
