import React from "react";
import { ImageBackground, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Container, Content, Text, List, ListItem } from "native-base";
import { AsyncStorage } from "react-native";

const routes = [
  { route: "Moves", icon: "md-filing" },
  { route: "Logout", icon: "md-log-out" }
];
export default class SideBar extends React.Component {
  constructor() {
    super();
  }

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
              paddingTop: 20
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
              renderRow={data => {
                return (
                  <ListItem
                    button
                    onPress={() =>
                      data.route == "Logout"
                        ? this.logout()
                        : this.props.navigation.navigate(data.route)
                    }
                  >
                    <Ionicons name={data.icon} size={20} color="gray" />
                    <Text style={{ marginLeft: 5 }}>{data.route}</Text>
                  </ListItem>
                );
              }}
            />
          </View>
        </Content>
      </Container>
    );
  }
}
