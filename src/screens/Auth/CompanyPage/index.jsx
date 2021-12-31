import { useNavigation } from '@react-navigation/native';
import { Button, Content } from 'native-base';
import React, { useEffect, useState } from 'react';
import { AsyncStorage, FlatList, Image, KeyboardAvoidingView, StatusBar, Text, View } from 'react-native';
import { Dropdown } from "react-native-material-dropdown";
import styles from './styles';

const LogoIcon = require("../../../images/logo.png");

const DATA = [
  {
    id: "1",
    title: "Company",
  },
  {
    id: "2",
    title: "Moving Crew",
  },
  {
    id: "3",
    title: "Referral agent",
  },
  {
    id: "4",
    title: "Customer",
  }
];

const Item = ({ item, onPress, backgroundColor, textColor }) => (
  <Button onPress={onPress} style={[styles.goButton,backgroundColor]}>
    <Text style={[styles.goButtonText, textColor]}>{item.title}</Text>
  </Button>
);

function CompanyMenu() {
  const [selectedId, setSelectedId] = useState(null);
  const [companyPage, setCompanyPage] = useState("");
  const navigation= useNavigation();

  const renderItem = ({ item }) => {
    const backgroundColor = item.id === selectedId ? "#4285f4" : "#aaa";
    const color = item.id === selectedId ? 'white' : '#000000';

    return (
      <Item
        item={item}
        onPress={() => {setSelectedId(item.id),setCompanyPage(item.title)}}
        backgroundColor={{ backgroundColor }}
        textColor={{ color }}
      />
    );
  };
  const NextMoveButton= async()=>{
    if (companyPage==="Company"){
        navigation.navigate("CompanyMenu")
      }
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

    return (
      <KeyboardAvoidingView style={styles.container}>
          <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />
          <Content contentContainerStyle={styles.container}>
            <Image style={styles.image} source={LogoIcon} />
            <View style={{marginTop:10}}>
            <FlatList
             data={DATA}
             renderItem={renderItem}
             keyExtractor={(item) => item.id}
             extraData={selectedId}
             />
             </View>
            {/* <Dropdown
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
              /> */}
            <Button onPress={NextMoveButton} style={styles.goButtonNext}>
            <Text uppercase={false} style={styles.goButtonText}>
              Next
            </Text>
            </Button>
            </Content>
        </KeyboardAvoidingView>
    );
}

export default CompanyMenu;

