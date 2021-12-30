import React from "react";
import { Dimensions, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { Icon, Button, Text, View } from "native-base";

import styles from "./stylesNative";
import { useNavigation } from "@react-navigation/native";

function HeaderStatement({ openModalUser, profileInStatement }) {
  const screenWidth = Math.round(Dimensions.get("window").width);
  const navigation = useNavigation();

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
      <TouchableOpacity style={styles.contentTitle} onPress={openModalUser}>
        <View style={styles.contentMainTitleAndIcon}>
          <Text style={styles.mainTitle}>Statement</Text>
          <FontAwesome5
            name="sort-down"
            size={20}
            style={[styles.iconColor, styles.iconDown]}
          />
        </View>
        <Text style={styles.driverTitle}>
          {profileInStatement ? profileInStatement.name : ""}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default HeaderStatement;
