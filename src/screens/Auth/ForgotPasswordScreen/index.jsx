/* eslint-disable no-underscore-dangle */
import React, { useRef, useState, useEffect } from "react";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  StatusBar
} from "react-native";
import { Content, Form, Item, Input, Button, Text } from "native-base";

import styles from "./stylesNative";

const LogoImage = require("../../../images/logo.png");

function ForgotPasswordScreen({ navigation: { navigate }, passwordRecovery }) {
  const [email, setEmail] = useState("");
  const [subDomain, setSubDomain] = useState("");

  function onChangeEmail(text) {
    setEmail(text);
  }

  function onChangeSubDomain(text) {
    setSubDomain(text);
  }

  async function getCredentials() {
    const currentEmail = await AsyncStorage.getItem("current_email");
    const currentSubDomain = await AsyncStorage.getItem("current_subDomain");

    setEmail(currentEmail);
    setSubDomain(currentSubDomain);
  }

  useEffect(() => {
    getCredentials();
  }, []);

  async function reset_password() {
    if (subDomain !== "" && subDomain !== null) {
      AsyncStorage.setItem("current_email", email);
      AsyncStorage.setItem(
        "current_subDomain",
        subDomain.replace(/\s/g, "").toLocaleLowerCase()
      );
      const subDom = subDomain.replace(/\s/g, "").toLocaleLowerCase();
      try {
        const credentials = {
          email,
          account: subDom
        };

        passwordRecovery(credentials, navigate);
      } catch (err) {
        console.log(err);
      }
    }
  }

  return (
    <KeyboardAvoidingView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />
      <Content contentContainerStyle={styles.container}>
        <Image style={styles.image} source={LogoImage} />
        <Form style={styles.form}>
          <Item style={styles.formItem}>
            <Input
              autoCapitalize="none"
              autoCorrect={false}
              autoCompleteType="email"
              placeholder="Email"
              style={styles.textInput}
              keyboardType="email-address"
              onChangeText={text => onChangeEmail(text)}
              value={email}
              placeholderTextColor="gray"
              onSubmitEditing={() => passwordRef._root.focus()}
            />
          </Item>

          <Item style={styles.formItem}>
            <Input
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="Company Name"
              style={styles.textInput}
              onChangeText={text => onChangeSubDomain(text)}
              value={subDomain}
              placeholderTextColor="gray"
            />
          </Item>

          <Button onPress={reset_password} style={styles.goButton}>
            <Text uppercase={false} style={styles.goButtonText}>
              Send Email
            </Text>
          </Button>
        </Form>
      </Content>
    </KeyboardAvoidingView>
  );
}

ForgotPasswordScreen.navigationOptions = ({ navigation }) => ({
  title: navigation.getParam("company"),
  headerTintColor: "grey"
});

export default ForgotPasswordScreen;
