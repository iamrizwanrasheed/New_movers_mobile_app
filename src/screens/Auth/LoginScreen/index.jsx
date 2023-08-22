/* eslint-disable no-underscore-dangle */
import React, { useRef, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  StatusBar
} from "react-native";
import { Content, Form, Item, Input, Button, Text } from "native-base";
import { useSelector } from "react-redux";

import styles from "./stylesNative";

const LogoImage = require("../../../images/logo.png");

function LoginScreen({
  login: { errorLogin, isFetching },
  navigation: { navigate },
  signIn
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const userState = useSelector(state => state.user);

  let passwordRef = useRef();

  function onChangeEmail(text) {
    setEmail(text);
  }

  function onChangePassword(text) {
    setPassword(text);
  }

  async function getCredentials() {
    const currentEmail = await AsyncStorage.getItem("current_email");
    const currentPassword = await AsyncStorage.getItem("current_password");

    setEmail(currentEmail);
    setPassword(currentPassword);
  }

  useEffect(() => {
    getCredentials();
  }, []);

  async function signInApp() {
    await AsyncStorage.setItem("current_email", email);
    await AsyncStorage.setItem("current_password", password);

    try {
      let company = await AsyncStorage.getItem("company");
      company = company?.trim() || "";
      const { token } = userState;
      const credentials = {
        email,
        password,
        notification_token: token
      };
      if (
        credentials.notification_token !== null &&
        credentials.notification_token !== undefined
      ) {
        console.log("asd", credentials, navigate);
        signIn(credentials, company, navigate);
      } else {
        alert("Unable to get notification token");
      }
    } catch (err) {
      console.log(err);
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

          <Item style={styles.customLinks}>
            <Text
              style={styles.customRightLink}
              onPress={() =>
                navigate("LoginStack", { screen: "Forgot Password" })
              }
            >
              Forgot Password?
            </Text>
          </Item>

          <Item style={styles.formItem}>
            <Input
              autoCapitalize="none"
              secureTextEntry
              placeholder="Password"
              style={styles.textInput}
              onChangeText={text => onChangePassword(text)}
              value={password}
              placeholderTextColor="gray"
              ref={input => {
                passwordRef = input;
              }}
            />
          </Item>

          {errorLogin && errorLogin.message && (
            <Text style={styles.textError}>{errorLogin.message}</Text>
          )}

          <Button
            onPress={signInApp}
            disabled={isFetching}
            style={styles.goButton}
          >
            <Text uppercase={false} style={styles.goButtonText}>
              Login
            </Text>
            {isFetching && (
              <ActivityIndicator animating color="#ffff" size="small" />
            )}
          </Button>
        </Form>
      </Content>
    </KeyboardAvoidingView>
  );
}

LoginScreen.navigationOptions = ({ navigation }) => ({
  title: navigation.getParam("company"),
  headerTintColor: "grey"
});

export default LoginScreen;
