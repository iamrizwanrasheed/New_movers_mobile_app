/* eslint-disable camelcase */
import React, { useEffect, useState } from "react";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import {
  Image,
  KeyboardAvoidingView,
  StatusBar
} from "react-native";
import { useSelector } from "react-redux";

import { Button, Content, Form, Item, Input, Text } from "native-base";
import styles from "./stylesNative";
import { goToCreateAccount } from "../../../utils/helperFunction";
import { CREATE_ACCOUNT_KEY } from "../../../constants/ApiOomovers";

const LogoIcon = require("../../../images/logo.png");

function LoginCompanyScreen({ navigation, validationCompany }) {
  const {
    company: { errorCompany }
  } = useSelector(state => state);

  const [state_company, set_state_company] = useState("");

  async function loadCompany() {
    const companyStorage = await AsyncStorage.getItem("company");
    set_state_company(companyStorage);
  }

  useEffect(() => {
    loadCompany();
  }, []);

  function onChangeTextCompany(text) {
    set_state_company(text);
  }

  async function gotToNextStep() {
    const { navigate } = navigation;
    // here validation if company exist

    if (state_company !== "" && state_company !== null) {
      try {
        await AsyncStorage.setItem(
          "company",
          state_company.replace(/\s/g, "").toLocaleLowerCase()
        );
        validationCompany(
          state_company.replace(/\s/g, "").toLocaleLowerCase(),
          navigate
        );
      } catch (err) {
        // console.log(err);
      }
    }
  }

  const createAccountLink=()=>{
    goToCreateAccount(CREATE_ACCOUNT_KEY)
  }

  return (
    <KeyboardAvoidingView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" translucent />
      <Content contentContainerStyle={styles.container}>
        <Image style={styles.image} source={LogoIcon} />
        <Form style={styles.form}>
          <Item style={styles.formItem}>
            <Input
              placeholder="Company Name"
              style={styles.textInput}
              autoCapitalize="none"
              onChangeText={text => onChangeTextCompany(text)}
              value={state_company}
              placeholderTextColor="gray"
            />
          </Item>
          <Item style={styles.textErrorContent}>
            {errorCompany && errorCompany.message && (
              <Text style={styles.textError}>{errorCompany.message}</Text>
            )}
          </Item>
          {/*
          <Item style={styles.customLinks}>
            <Text
              style={styles.customRightLink}
              onPress={createAccountLink}
            >
              Create Account
            </Text>
          </Item>
          */}

          <Button onPress={gotToNextStep} style={styles.goButton}>
            <Text uppercase={false} style={styles.goButtonText}>
              Next
            </Text>
          </Button>
        </Form>
      </Content>
    </KeyboardAvoidingView>
  );
}

LoginCompanyScreen.screenOptions = () => ({
  headerShown: false
});

export default LoginCompanyScreen;
