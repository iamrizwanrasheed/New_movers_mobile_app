import React, { useEffect, useState } from "react";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import { Image, View, Text } from "react-native";
import {
  Ionicons,
  FontAwesome,
  FontAwesome5,
  MaterialCommunityIcons
} from "@expo/vector-icons";
import { Container, Content, List, ListItem } from "native-base";

import { ContentDarkLogo, TextVersionApp, ContentList, Title } from "./styles";
import { useSelector } from "react-redux";

const app = require("../../../app.json");
const DarkLogo = require("../../images/drawer-logo.png");

const routes = [
  {
    route: "Moves",
    title: "Home",
    icon: "md-home",
    iconType: "Ionicons"
  },
  {
    route: "Logout",
    title: "Logout",
    icon: "md-log-out",
    iconType: "Ionicons"
  }
];

export default function SideBar({ navigation }) {

  const [user_state, set_user_state] = useState("");
  const [company_state, set_company_state] = useState("");
  const { user } = useSelector(state => state.user);

  async function loadCompany() {
    const companyStorage = await AsyncStorage.getItem("Company_Name");
    set_company_state(companyStorage);
  }
  async function loadUser() {
    const userStorage = await AsyncStorage.getItem("current_username");
    set_user_state(userStorage);
  }

  useEffect(() => {
    loadCompany();
    loadUser();
  }, [user]);

  function logout() {
    try {
       AsyncStorage.clear()
      navigation.navigate("LoginStack", { screen: "LoginCompany" })
    } catch (err) {
      // console.log(err);
    }
  }

  return (
    <Container>
      <Content>
        <ContentDarkLogo>
          <Image style={{ width: "90%", height: "50%" }} source={DarkLogo} />
        </ContentDarkLogo>
        <View style={{marginLeft:19}}>
          <Text style={{fontWeight:"bold",fontFamily: "OpenSans-bold",fontSize:16,paddingBottom:4,color:"#444"}}>
            {company_state}
          </Text>
          <Text style={{fontWeight:"600",fontFamily: "OpenSans-bold",color:"#444"}}>
            {user_state}
          </Text>
        </View>
        <ContentList>
          <List
            dataArray={routes}
            renderRow={data => (
              <ListItem
                button
                onPress={() =>
                  data.route === "Logout"
                    ? logout()
                    : navigation.navigate(data.route)
                }
              >
                {data.iconType === "Ionicons" && (
                  <Ionicons name={data.icon} size={20} color="gray" />
                )}

                {data.iconType === "MaterialCommunityIcons" && (
                  <MaterialCommunityIcons
                    name={data.icon}
                    size={20}
                    color="gray"
                  />
                )}

                {data.iconType === "FontAwesome" && (
                  <FontAwesome name={data.icon} size={18} color="gray" />
                )}

                {data.iconType === "FontAwesome5" && (
                  <FontAwesome5 name={data.icon} size={18} color="gray" />
                )}
                <Title>{data.title}</Title>
              </ListItem>
            )}
          />
        </ContentList>
        <TextVersionApp>{`Version ${app.expo.version}`}</TextVersionApp>
      </Content>
    </Container>
  );
}
