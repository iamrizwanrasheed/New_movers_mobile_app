import React from "react";
import { Dimensions, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { Icon, Button, Text, View } from "native-base";

import styles from "./stylesNative";

function HeaderSchedule({ navigation, openModalTruck, profileInTruck }) {
  const screenWidth = Math.round(Dimensions.get("window").width);

  return (
    <View
      style={[
        styles.mainHeader,
        {
          width: screenWidth
        }
      ]}
    >
      <View style={styles.mdMenuContent}>
        <Button transparent onPress={() => navigation.openDrawer()}>
          <Icon name="md-menu" size={26} style={styles.iconColor} />
        </Button>
      </View>
      <TouchableOpacity style={styles.contentTitle} onPress={openModalTruck}>
        <View style={styles.contentMainTitleAndIcon}>
          <Text style={styles.mainTitle}>Statement</Text>
          <FontAwesome5
            name="sort-down"
            size={20}
            style={[styles.iconColor, styles.iconDown]}
          />
        </View>
        <Text style={styles.driverTitle}>
          {profileInTruck ? profileInTruck.name : ""}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default HeaderSchedule;
