/* eslint-disable no-nested-ternary */
import React from "react";
// import Expo from "expo";
import { Ionicons } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  ScrollView,
  AsyncStorage,
  StatusBar,
  Platform
  // Switch,
  // Platform
  // Image,
  // TouchableOpacity,
  // RefreshControl,
  // Platform,
  // StatusBar
} from "react-native";

import {
  Root,
  Container,
  Content,
  // Icon,
  // Button,
  // Body,
  // Card,
  View,
  Text,
  Picker,
  Input,
  Item
} from "native-base";

import { SignOutTouchableOpacity, TextForButtonBlue } from "./styles";
import styles from "./stylesNatives";

function Profile({ navigation, user }) {
  // const [switchStatus, setSwitchStatus] = useState(false);

  function logout() {
    try {
      AsyncStorage.clear();
      navigation.navigate("LoginCompany");
    } catch (err) {
      // console.log(err);
    }
  }

  return (
    <Root>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "default" : "dark-content"}
      />
      <KeyboardAvoidingView
        behavior="padding"
        style={styles.container}
        keyboardVerticalOffset={80}
      >
        <Container padder>
          <Content style={{ padding: 15 }}>
            <View style={styles.sectionContainer}>
              <View
                style={{
                  flex: 1,
                  marginRight: 8
                }}
              >
                <View
                  style={{
                    marginTop: 20,
                    width: 54,
                    height: 54,
                    borderRadius: 27,
                    backgroundColor: "#ccc",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Ionicons name="md-image" size={25} color="gray" />
                </View>
              </View>

              <View style={{ flex: 5, marginRight: 8 }}>
                <Text style={styles.label}>
                  {user && user.name ? "Name" : ""}
                </Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="Name"
                    defaultValue={user.name || ""}
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                {user && user.email ? (
                  <Text style={styles.label}>EMAIL</Text>
                ) : null}
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="Email"
                    defaultValue={user.email || ""}
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>
                  {user.cell_phone ? "Phone" : ""}
                </Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="Phone"
                    defaultValue={user.cell_phone ? user.cell_phone : ""}
                    editable={false}
                    keyboardType="number-pad"
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>
                  {user && user.role && user.role.name ? "ROLE" : ""}
                </Text>
                <View style={styles.pickerWrapper}>
                  <Picker
                    mode="dropdown"
                    selectedValue={user && user.role ? user.role.name : ""}
                    enabled={false} // change when is posible edith
                    style={[
                      styles.input,
                      { fontSize: 16, fontWeight: "bold", color: "#aaaaaa" }
                    ]}
                  >
                    <Item label="Role" value="" />
                    <Item label="Helper" value="Helper" />
                    <Item label="Driver" value="Driver" />
                    {/* <Item label="Flat" value="Flat" /> */}
                  </Picker>
                </View>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                {user && user.address ? (
                  <Text style={styles.label}>ADDRESS</Text>
                ) : null}

                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="Address"
                    defaultValue={user ? user.address : ""}
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                {user && user.sin ? (
                  <Text style={styles.label}>SIN</Text>
                ) : null}
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="SIN"
                    defaultValue={user ? user.sin : ""}
                    editable={false}
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                {user && user.sin ? <Text style={styles.label}> </Text> : null}
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="Date of Birth"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                {user && user.dob ? (
                  <Text style={styles.label}>DOB</Text>
                ) : null}
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="DOB"
                    defaultValue={user ? user.dob : ""}
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>
                  {user && user.role && user.role.description ? "NOTE" : ""}
                </Text>
                <Item regular style={[styles.input, { height: 110 }]}>
                  <ScrollView style={{ maxHeight: 100 }}>
                    <Input
                      placeholderTextColor="#aaaaaa"
                      placeholder="Note"
                      defaultValue={
                        user && user.role ? user.role.description : ""
                      }
                      editable={false}
                      multiline
                      numberOfLines={3}
                      style={{ textAlignVertical: "top" }}
                    />
                  </ScrollView>
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8, alignItems: "flex-end" }}>
                <SignOutTouchableOpacity onPress={() => logout()}>
                  <TextForButtonBlue>Sign Out</TextForButtonBlue>
                </SignOutTouchableOpacity>
              </View>
            </View>

            {/* <View style={styles.sectionContainer}>
              <View
                style={{
                  flex: 1,
                  marginRight: 8,
                  borderBottomWidth: 2,
                  paddingBottom: 10,
                  borderColor: "#ccc"
                }}
              >
                <Text
                  style={{ fontSize: 18, color: "#4c4c4c", fontWeight: "bold" }}
                >
                  Estimator/Booker Shares
                </Text>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>MOVE COST</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="0.0"
                    defaultValue=""
                    editable={false}
                    keyboardType="number-pad"
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>FUEL</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Fuel"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>INSURANCE</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Insurance"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View
                style={{
                  flex: 1,
                  marginRight: 8
                }}
              >
                <Text style={styles.label}>OTHER</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Other"
                    defaultValue=""
                    editable={false}
                    keyboardType="number-pad"
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>SURCHARGE</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Surcharge"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>PACKING</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Packing"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>
            </View> */}
          </Content>
        </Container>
      </KeyboardAvoidingView>
    </Root>
  );
}

export default Profile;
