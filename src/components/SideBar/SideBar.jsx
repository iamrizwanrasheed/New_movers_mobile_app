import React from "react";
import { Image, AsyncStorage } from "react-native";
import {
  Ionicons,
  FontAwesome,
  FontAwesome5,
  MaterialCommunityIcons
} from "@expo/vector-icons";
import { Container, Content, List, ListItem } from "native-base";

import { ContentDarkLogo, TextVersionApp, ContentList, Title } from "./styles";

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
  function logout() {
    try {
      AsyncStorage.clear();
      navigation.navigate("LoginStack", { screen: "LoginCompany" });
    } catch (err) {
      // console.log(err);
    }
  }

  return (
    <Container>
      <Content>
        <ContentDarkLogo>
          <Image
            style={{ width: "90%", height: "50%" }}
            source={DarkLogo}
            style={{
              borderWidth: 0,
              borderColor: "red",
              alignSelf: "center",
              flex: 1,
              marginLeft: 30,
              marginRight: 30,
              width: 150
            }}
            imageStyle={{ resizeMode: "contain", padding: 30 }}
          />
        </ContentDarkLogo>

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
