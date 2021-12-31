import { useNavigation } from '@react-navigation/native';
import { Button, Content } from 'native-base';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, KeyboardAvoidingView, StatusBar, Text, View } from 'react-native';
import { Dropdown } from "react-native-material-dropdown";
import styles from './styles';

const LogoIcon = require("../../../images/logo.png");

const DATA = [
  {
    id: "bd7acbea-c1b1-46c2-aed5-3ad53abb28ba",
    title: "Company",
  },
  {
    id: "3ac68afc-c605-48d3-a4f8-fbd91aa97f63",
    title: "Moving Crew",
  },
  {
    id: "3ac68afc-bdjwbdjc605-48d3-a4f8-fbd91aa97f63",
    title: "Referral agent",
  },
  {
    id: "58694a0f-3da1-471f-bd96-145571e29d72",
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

  const renderItem = ({ item }) => {
    const backgroundColor = item.id === selectedId ? "#4285f4" : "#aaa";
    const color = item.id === selectedId ? 'white' : '#000000';

    return (
      <Item
        item={item}
        onPress={() => {setSelectedId(item.id),console.log(item.id)}}
        backgroundColor={{ backgroundColor }}
        textColor={{ color }}
      />
    );
  };

  // const [btnPress, setBtnPress]=useState(false);


  // let btnColour="#aaa"
  // if(btnPress===true){
  //   btnColour = "#4285f4";
  // }
  // else if(btnPress===false){
  //   btnColour = "#aaa";
  // }
  // const BtnPrs=()=>{
  //   if (btnPress===true){
  //     setBtnPress(false)
  //   }else {
  //     setBtnPress(true)
  //   }
  // }
  // if (cargo_alert_importance === "text_success") {
  //   btnColour = "#4285f4";
  // } else if (cargo_alert_importance === "text_warning") {
  //   btnColour = "#aaa";
  // }
    // const[signin,setSignIn]=useState("");
    // const navigation = useNavigation();
    // const onChangeText=(text)=>{
    //     setSignIn(text);
    // }
    // useEffect(()=>{
    //     if (signin==="Company"){
    //         navigation.navigate("LoginCompany")
    //     }
    // },[signin])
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
            {/* <View>
            <Button onPress={BtnPrs} style={{...styles.goButton,backgroundColor:btnColour}}>
            <Text uppercase={false} style={styles.goButtonText}>
            Company
            </Text>
            </Button>
            <Button onPress={BtnPrs} style={{...styles.goButton,backgroundColor:btnColour}}>
            <Text uppercase={false} style={styles.goButtonText}>
            Moving Crew
            </Text>
            </Button>
            <Button onPress={BtnPrs} style={{...styles.goButton,backgroundColor:btnColour}}>
            <Text uppercase={false} style={styles.goButtonText}>
            Referral Agent
            </Text>
            </Button>
            <Button onPress={BtnPrs} style={{...styles.goButton,backgroundColor:btnColour}}>
            <Text uppercase={false} style={styles.goButtonText}>
            Customer
            </Text>
            </Button>
            </View> */}
            <Button onPress={()=>console.log("presed")} style={styles.goButtonNext}>
            <Text uppercase={false} style={styles.goButtonText}>
              Next
            </Text>
            </Button>
            </Content>
        </KeyboardAvoidingView>
    );
}

export default CompanyMenu;

