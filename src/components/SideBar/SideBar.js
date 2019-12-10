import React from "react";
import { ImageBackground, View, AsyncStorage } from "react-native";
import {
  Ionicons,
  FontAwesome,
  FontAwesome5,
  MaterialCommunityIcons
} from "@expo/vector-icons";
import { Container, Content, Text, List, ListItem } from "native-base";

const app = require("../../../app.json");

const routes = [
  {
    route: "Home",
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
export default class SideBar extends React.Component {
  logout() {
    AsyncStorage.clear();
    this.props.navigation.navigate("Login");
  }

  render() {
    return (
      <Container>
        <Content>
          <View
            style={{
              flex: 1,
              height: 100,
              paddingTop: 20,
              marginTop: 24
            }}
          >
            <ImageBackground
              source={require("../../images/logo_dark.png")}
              style={{
                height: "100%"
              }}
            />
          </View>
          <View style={{ flex: 1, paddingTop: 10 }}>
            <List
              dataArray={routes}
              renderRow={data => (
                <ListItem
                  button
                  onPress={() =>
                    data.route === "Logout"
                      ? this.logout()
                      : this.props.navigation.navigate(data.route)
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
                  <Text style={{ marginLeft: 5 }}>{data.title}</Text>
                </ListItem>
              )}
            />
          </View>
          <Text
            style={{
              color: "#ccc",
              fontSize: 14,
              marginLeft: 16,
              marginTop: 16
            }}
          >
            {`Version ${app.expo.version}`}
          </Text>
        </Content>
      </Container>
    );
  }
}
