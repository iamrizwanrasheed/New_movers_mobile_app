/* eslint-disable no-nested-ternary */
import React, { useEffect, useState } from "react";
// import Expo from "expo";
import { AsyncStorage, Image, ScrollView } from "react-native";
import { Container, Content, Input, Item, Root, Text, View } from "native-base";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch } from "react-redux";

import ModalUsers from "../../components/Profile/ModalUsers";
import { getProfilesAction } from "../../actions/Profile/profileAction";

import { SignOutTouchableOpacity, TextForButtonBlue } from "./styles";
import styles from "./stylesNatives";

function Profile({ navigation, user }) {
  const [stateLoading, setStateLoading] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProfilesAction());
  }, []);

  function logout() {
    try {
      AsyncStorage.clear().then(() => {
        navigation.navigate("LoginCompany");
      });
    } catch (err) {
      // console.log(err);
    }
  }

  return (
    <Root>
      {/* <KeyboardAvoidingView
        behavior="padding"
        style={styles.container}
        keyboardVerticalOffset={80}
      > */}

      <Container padder>
        <Content style={{ padding: 15 }}>
          <ModalUsers setStateLoading={setStateLoading} />

          {stateLoading ? <Text>Loading...</Text> : null}

          <View style={styles.sectionContainer}>
            <View
              style={{
                flex: 1,
                marginRight: 8
              }}
            >
              {user && user.avatar && user.avatar.url ? (
                <Image
                  style={{
                    marginTop: 20,
                    width: 54,
                    height: 54,
                    borderRadius: 27
                  }}
                  source={{
                    uri: `https://oomovers.bookamove.com/${user.avatar.url}`
                  }}
                />
              ) : (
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
              )}
            </View>

            <View style={{ flex: 5, marginRight: 8 }}>
              <Text style={styles.label}>
                {user && user.name ? "NAME" : ""}
              </Text>
              <Item regular style={styles.input}>
                <Input
                  placeholderTextColor="#aaaaaa"
                  placeholder="NAME"
                  defaultValue={user && user.name ? user.name : ""}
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
                  defaultValue={user && user.email ? user.email : ""}
                  editable={false}
                />
              </Item>
            </View>
          </View>

          <View style={styles.sectionContainer}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>
                {user && user.cell_phone ? "PHONE" : ""}
              </Text>
              <Item regular style={styles.input}>
                <Input
                  placeholderTextColor="#aaaaaa"
                  placeholder="PHONE"
                  defaultValue={user && user.cell_phone ? user.cell_phone : ""}
                  editable={false}
                  keyboardType="number-pad"
                />
              </Item>
            </View>

            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>
                {user && user.role && user.role.name ? "ROLE" : ""}
              </Text>
              <Item regular style={styles.input}>
                <Input
                  placeholderTextColor="#aaaaaa"
                  placeholder="ROLE"
                  defaultValue={user && user.role ? user.role.name : ""}
                  editable={false}
                />
              </Item>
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
                  placeholder="ADDRESS"
                  defaultValue={user && user.address ? user.address : ""}
                  editable={false}
                />
              </Item>
            </View>
          </View>

          <View style={styles.sectionContainer}>
            <View style={{ flex: 1, marginRight: 8 }}>
              {user && (user.sin || user.dob) ? (
                user.sin ? (
                  <Text style={styles.label}>SIN </Text>
                ) : null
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
              {user && (user.sin || user.dob) ? (
                user.dob ? (
                  <Text style={styles.label}>DATE OF BIRTH</Text>
                ) : null
              ) : null}

              <Item regular style={styles.input}>
                <Input
                  placeholderTextColor="#aaaaaa"
                  placeholder="DATE OF BIRTH"
                  defaultValue={user ? user.dob : ""}
                  editable={false}
                />
              </Item>
            </View>
          </View>

          <View style={styles.sectionContainer}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>
                {user && user.title ? "NOTE" : ""}
              </Text>
              <Item regular style={[styles.input, { height: 110 }]}>
                <ScrollView style={{ maxHeight: 100 }}>
                  <Input
                    placeholderTextColor="#aaaaaa"
                    placeholder="NOTE"
                    defaultValue={user && user.role ? user.title : ""}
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

      {/* </KeyboardAvoidingView> */}
    </Root>
  );
}

export default Profile;
