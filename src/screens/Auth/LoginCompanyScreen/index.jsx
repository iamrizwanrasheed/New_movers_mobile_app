import React from "react";
import { Image, AsyncStorage, KeyboardAvoidingView } from "react-native";

import { Content, Form, Item, Input, Button, Text } from "native-base";
import styles from "./stylesNative";

const LogoIcon = require("../../../images/logo.png");

export default class LoginCompanyScreen extends React.Component {
  static navigationOptions = () => ({
    headerShown: false
  });

  constructor() {
    super();
    this.state = {
      company: ""
    };
  }

  async componentDidMount() {
    this.props.error = null;
    const company = await AsyncStorage.getItem("company");
    this.setState({
      company
    });
  }

  onChangeTextCompany(text) {
    this.setState({ company: text });
  }

  gotToNextStep = async () => {
    const { company } = this.state;
    const {
      navigation: { navigate },
      validationCompany
    } = this.props;
    // console.log(this.props);
    // here validation if company exist

    try {
      await AsyncStorage.setItem("company", company);
      validationCompany(company, navigate);
    } catch (err) {
      // console.log(err);
    }
  };

  render() {
    const { company } = this.state;
    const {
      company: { errorCompany }
    } = this.props;

    console.log(errorCompany);

    return (
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Content contentContainerStyle={styles.container}>
          <Image style={styles.image} source={LogoIcon} />
          <Form style={styles.form}>
            <Item style={styles.formItem}>
              <Input
                placeholder="Company Name"
                style={styles.textInput}
                onChangeText={text => this.onChangeTextCompany(text)}
                value={company}
                placeholderTextColor="gray"
              />
            </Item>
            <Item style={styles.textErrorContent}>
              {errorCompany && errorCompany.message && (
                <Text style={styles.textError}>{errorCompany.message}</Text>
              )}
            </Item>

            <Button onPress={this.gotToNextStep} style={styles.goButton}>
              <Text uppercase={false} style={styles.goButtonText}>
                Next
              </Text>
            </Button>
          </Form>
        </Content>
      </KeyboardAvoidingView>
    );
  }
}
