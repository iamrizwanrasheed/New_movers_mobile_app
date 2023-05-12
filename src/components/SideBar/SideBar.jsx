import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image, View, Text } from "react-native";
import {
  Ionicons,
  FontAwesome,
  FontAwesome5
} from "@expo/vector-icons";
import { Container, Content, List, ListItem } from "native-base";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// import { ContentDarkLogo, TextVersionApp, ContentList, Title } from "./styles";
import styles from "./styles";
import { useSelector } from "react-redux";
import { Colors } from "../../constants/colors";

const app = require("../../../app.json");
const DarkLogo = require("../../images/drawer-logo.png");

const routes = [
  {
    route: "Moves",
    title: "Moves",
    icon: "home",
    iconType: "MaterialCommunityIcons"
  },
  {
    route: "Logout",
    title: "Logout",
    icon: "logout",
    iconType: "MaterialCommunityIcons"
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
      console.log(err);
    }
  }


  return (
    <Container>
      <Content style={{backgroundColor: Colors.white}}>
        <View style={styles.ContentDarkLogo}>
          <Image style={{ width: "100%", height: 39}} source={DarkLogo} />
        
          <Text style={styles.CompanyName}>
            {company_state}
          </Text>
          <Text style={{fontWeight:"600",fontFamily: "OpenSans-bold", color: Colors.blue5}}>
            {user_state}
          </Text>
        </View>
        <View style={styles.ContentList}>
          <List
            dataArray={routes}
            noIndent={true}
            itemDivider={false}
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
                  <Ionicons name={data.icon} size={20} color={Colors.blue4} />
                )}

                {data.iconType === "MaterialCommunityIcons" && (
                  <MaterialCommunityIcons
                    name={data.icon}
                    size={26}
                    color={Colors.blue4}
                  />
                )}

                {data.iconType === "FontAwesome" && (
                  <FontAwesome name={data.icon} size={18} color={Colors.blue6} />
                )}

                {data.iconType === "FontAwesome5" && (
                  <FontAwesome5 name={data.icon} size={18} color="gray" />
                )}
                <Text style={styles.Title}>{data.title}</Text>
              </ListItem>
            )}
          />
        </View>
        <Text style={styles.TextVersionApp}>{`v${app.expo.version}`}</Text>
      </Content>
    </Container>
  );
}
