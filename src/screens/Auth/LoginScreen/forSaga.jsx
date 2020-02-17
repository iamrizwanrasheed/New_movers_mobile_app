/* eslint-disable no-underscore-dangle */
import React, { useRef, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  Image,
  ActivityIndicator,
  AsyncStorage,
  KeyboardAvoidingView
} from "react-native";
import { Content, Form, Item, Input, Button, Text } from "native-base";

import { Creators as loginActions } from "../../../store/ducks/login";

const LogoImage = require("../../../images/logo.png");
import styles from "./stylesNative";

function LoginScreen({
  // login: { errorLogin, isFetching },
  navigation: { navigate }
  // signIn
}) {
  const { errorLogin, isFetching } = useSelector(state => state.login);
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  let passwordRef = useRef();

  async function onChangeEmail(text) {
    try {
      await AsyncStorage.setItem("current_email", text);
      setEmail(text);
    } catch (err) {
      //
    }
  }

  async function onChangePassword(text) {
    try {
      await AsyncStorage.setItem("current_password", text);
      setPassword(text);
    } catch (err) {
      //
    }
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
    try {
      const company = await AsyncStorage.getItem("company");

      const credentials = {
        email,
        password
      };

      dispatch(loginActions.login_request(credentials, company, navigate));

      // signIn(credentials, company, navigate);
    } catch (err) {
      // console.log(err);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Content contentContainerStyle={styles.container}>
        <Image style={styles.image} source={LogoImage} />
        <Form style={styles.form}>
          <Item style={styles.formItem}>
            <Input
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
