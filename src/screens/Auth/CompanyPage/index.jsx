import { useNavigation } from '@react-navigation/native';
import { Button, Content } from 'native-base';
import React, { useEffect, useState } from 'react';
import { Image, KeyboardAvoidingView, StatusBar, Text, View } from 'react-native';
import { Dropdown } from "react-native-material-dropdown";
import styles from './styles';

const LogoIcon = require("../../../images/logo.png");

function CompanyMenu() {
    const[signin,setSignIn]=useState("");
    const navigation = useNavigation();
    const onChangeText=(text)=>{
        setSignIn(text);
    }
    useEffect(()=>{
        if (signin==="Company"){
            navigation.navigate("LoginCompany")
        }
    },[signin])
    return (
      <KeyboardAvoidingView style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />
          <Content contentContainerStyle={styles.container}>
            <Image style={styles.image} source={LogoIcon} />
            <Dropdown
                value={signin}
                fontSize={14}
                activeLineWidth={0}
                lineWidth={0}
                placeholder="Login"
                placeholderStyle={{
                  color: "#cccccc",
                  fontFamily: "OpenSans-bold",
                  fontSize: 18
                }}
                textColor="#444444"
                data={[
                  {
                    value: "Company"
                  },
                  {
                    value: "Moving Crew"
                  },
                  {
                    value:"Referral agent"
                  },
                  {
                    value:"customer"
                  }
                ]}
                inputContainerStyle={{ paddingLeft: 7 }}
                labelHeight={15}
                pickerStyle={{
                  borderBottomColor: "transparent",
                  paddingLeft: 8,
                  borderWidth: 0
                }}
                dropdownOffset={{ top: 0, left: 20 }}
                containerStyle={{
                  width: "100%",
                  paddingLeft: 5,
                  height: 56.2,
                  backgroundColor: "white",
                  borderWidth: 1,
                  borderRadius: 4,
                  borderColor: "#cccccc",
                }}
                onChangeText={text => onChangeText(text)}
              />
            <Button onPress={()=>console.log("presed")} style={styles.goButton}>
            <Text uppercase={false} style={styles.goButtonText}>
              Next
            </Text>
            </Button>
            </Content>
        </KeyboardAvoidingView>
    );
}

export default CompanyMenu;

