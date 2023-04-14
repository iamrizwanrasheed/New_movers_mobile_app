import { useNavigation } from '@react-navigation/native';
import { Button, Content } from 'native-base';
import React, { useEffect, useState } from 'react';
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import { Image, KeyboardAvoidingView, StatusBar, Text, View } from 'react-native';
import FlatList from "@shopify/flash-list";
import { Dropdown } from "react-native-material-dropdown";
import styles from './styles';

const LogoIcon = require("../../../images/logo.png");

function CompanyMenu() {
  const navigation= useNavigation();

  const NextMoveButton= async()=>{
        navigation.navigate("CompanyMenu")
    // if (companyPage==="Moving Crew"){
    //     await AsyncStorage.setItem("company","movingcrew");
    //     navigation.navigate("Login")
    //   }
    //   if (companyPage==="Referral agent"){
    //   await AsyncStorage.setItem("company","referralagent");
    //   navigation.navigate("Login")
    // }
    // if (companyPage==="Customer"){
    //   await AsyncStorage.setItem("company", movingcrew);
    //   navigation.navigate("CompanyMenu")
    //   }
      // else{
      //   alert("Please select a company for SignIn")
      // }
  }
  const ReferralLogin=async()=>{
        await AsyncStorage.setItem("company","referralagent");
        navigation.navigate("Login")
  }
  const CustomerLogin=async()=>{
        await AsyncStorage.setItem("company","");
        navigation.navigate("Login")
  }

    return (
      <KeyboardAvoidingView style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />
          <Content contentContainerStyle={styles.container}>
              <Image style={styles.image} source={LogoIcon} />
            <Button style={styles.goButton} onPress={CustomerLogin}>
            <Text style={styles.goButtonText}>
              Customer Login
            </Text>
          </Button>
          <View style={styles.btnTxtView}>
          <Text style={styles.goButtonText1} onPress={ReferralLogin}>
            Referral Agent Login
            </Text>
          <Text style={styles.goButtonText1} onPress={NextMoveButton}>
              Company Login
            </Text>
            </View>
            </Content>
        </KeyboardAvoidingView>
    );
}

export default CompanyMenu;

