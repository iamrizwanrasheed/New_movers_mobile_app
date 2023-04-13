import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { Image, KeyboardAvoidingView } from "react-native";
import { AsyncStorage } from "@react-native-async-storage/async-storage";

import { Content, Form, Item, Input, Button, Text } from "native-base";

import { Creators as companyActions } from "../../../store/ducks/company";
import styles from "./stylesNative";

const LogoIcon = require("../../../images/logo.png");

// class LoginCompanyScreen extends React.Component {
function LoginCompanyScreen({ navigation: { navigate } }) {
  const { errorCompany } = useSelector(state => state.company);
  const dispatch = useDispatch();

  const [company, setCompany] = useState("");

  async function loadFont() {
    const companyStore = await AsyncStorage.getItem("company");
    setCompany(companyStore);
  }

  useEffect(() => {
    loadFont();
  }, []);

  function onChangeTextCompany(text) {
    setCompany(text);
  }

  async function gotToNextStep() {
    // here validation if company exist

    try {
      await AsyncStorage.setItem("company", company);
      dispatch(companyActions.company_request({ company, navigate }));
    } catch (err) {
      // console.log(err);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <Content contentContainerStyle={styles.container}>
        <Image style={styles.image} source={LogoIcon} />
        <Form style={styles.form}>
          <Item style={styles.formItem}>
            <Input
              placeholder="Company Name"
              style={styles.textInput}
              onChangeText={text => onChangeTextCompany(text)}
              value={company}
              placeholderTextColor="gray"
            />
          </Item>
          <Item style={styles.textErrorContent}>
            {errorCompany && errorCompany.message && (
              <Text style={styles.textError}>{errorCompany.message}</Text>
            )}
          </Item>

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
// }
LoginCompanyScreen.navigationOptions = () => ({
  headerShown: false
});

export default LoginCompanyScreen;
