/* eslint-disable no-nested-ternary */
import React, { useState } from "react";
// import Expo from "expo";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import {
  KeyboardAvoidingView,
  ScrollView,
  Switch,
  Platform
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
  CheckBox,
  Item
} from "native-base";

import styles from "./stylesNatives";

function Perfil() {
  const [switchStatus, setSwitchStatus] = useState(false);
  return (
    <Root>
      <KeyboardAvoidingView
        behavior="padding"
        style={styles.container}
        keyboardVerticalOffset={80}
      >
        <Container padder>
          <Content>
            <View style={styles.sectionContainer}>
              <View style={{ flex: 3, marginRight: 8 }}>
                <Text style={{ ...styles.label, fontSize: 22 }}>
                  Mover Profile
                </Text>
              </View>

              <View
                style={{
                  flex: 3,
                  marginRight: 8,
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Text
                  style={{ ...styles.label, fontSize: 16, color: "#4285f4" }}
                >
                  <FontAwesome5 name="balance-scale" />
                  {` Statement`}
                </Text>
              </View>
            </View>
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
                    borderRadius: 54 / 2,
                    backgroundColor: "#ccc",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <Ionicons name="md-image" size={25} color="gray" />
                </View>
              </View>

              <View style={{ flex: 5, marginRight: 8 }}>
                <Text style={styles.label}>NAME</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Name"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 3, marginRight: 8 }}>
                <Text style={styles.label}>ROLE</Text>
                <View style={styles.pickerWrapper}>
                  <Picker
                    mode="dropdown"
                    selectedValue="Helper"
                    enabled={false} // change when is posible edith
                    style={[styles.input, { fontSize: 16, fontWeight: "bold" }]}
                  >
                    <Item label="Helper" value="Helper" />
                    <Item label="Driver" value="Driver" />
                    {/* <Item label="Flat" value="Flat" /> */}
                  </Picker>
                </View>
              </View>

              <View style={{ flex: 1, width: "90%" }}>
                <Text style={[styles.label, { paddingLeft: 10 }]}>ACTIVE</Text>
                {/* <CheckBox
                  style={{ borderRadius: 5, width: 25, height: 25 }}
                  checked={false}
                  color="#4285f4"
                /> */}

                <Switch
                  // style={{ }}
                  style={{
                    width: 50,
                    height: 50,
                    transform: [{ scaleX: 1.5 }, { scaleY: 1.5 }]
                  }}
                  value={switchStatus}
                  trackColor={{
                    true: "#4285f4",
                    false: Platform.OS === "android" ? "#ccc" : "#fbfbfb"
                  }}
                  thumbColor={[
                    Platform.OS === "ios"
                      ? "#FFFFFF"
                      : switchStatus
                      ? "#4285f4"
                      : "#ffffff"
                  ]}
                  onValueChange={() => setSwitchStatus(!switchStatus)}
                />
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}> </Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Phone"
                    defaultValue=""
                    editable={false}
                    keyboardType="number-pad"
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>EMAIL</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Email"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>ADDRESS</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Address"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>SIN</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="SIN"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>

              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>DATE OF BIRTH</Text>
                <Item regular style={styles.input}>
                  <Input
                    placeholderTextColor="gray"
                    placeholder="Date of Birth"
                    defaultValue=""
                    editable={false}
                  />
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
              <View style={{ flex: 1, marginRight: 8 }}>
                <Text style={styles.label}>NOTE</Text>
                <Item regular style={[styles.input, { height: 110 }]}>
                  <ScrollView style={{ maxHeight: 100 }}>
                    <Input
                      placeholderTextColor="gray"
                      placeholder="Note"
                      defaultValue=""
                      editable={false}
                      multiline
                      numberOfLines={3}
                      style={{ textAlignVertical: "center" }}
                    />
                  </ScrollView>
                </Item>
              </View>
            </View>

            <View style={styles.sectionContainer}>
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
            </View>
          </Content>
        </Container>
      </KeyboardAvoidingView>
    </Root>
  );
}

Perfil.navigationOptions = () => ({
  title: `Name User`,
  headerTintColor: "#fff"
  // headerStyle: {
  //   backgroundColor: navigation.getParam("color")
  // },
  // headerLeft: () => (
  //   <View>
  //     <Button transparent onPress={() => navigation.navigate("Moves")}>
  //       <Text style={{ color: "white", fontSize: 20 }}>
  //         <Ionicons name="ios-arrow-round-back" size={30} color="#fff" />
  //       </Text>
  //     </Button>
  //   </View>
  // ),
  // headerRight: () => (
  //   <View>
  //     <Button
  //       transparent
  //       onPress={() =>
  //         navigation.state.params.getMoveDetails(navigation.getParam("id"))
  //       }
  //     >
  //       <Icon name="ios-refresh" style={{ color: "white", fontSize: 20 }} />
  //     </Button>
  //   </View>
  // )
});

export default Perfil;
