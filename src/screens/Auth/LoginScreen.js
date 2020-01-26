import React from "react";
import {
  StyleSheet,
  Dimensions,
  Image,
  ActivityIndicator,
  AsyncStorage,
  KeyboardAvoidingView
} from "react-native";

import { Content, Form, Item, Input, Button, Text } from "native-base";

const window = Dimensions.get("window");

const LogoImage = require("../../images/logo.png");

export default class LoginScreen extends React.Component {
  static navigationOptions = ({ navigation }) => ({
    title: navigation.getParam("company"),
    headerTintColor: "grey"
  });

  constructor() {
    super();
    this.state = {
      // company: "",
      email: "",
      password: ""
      // errors: []
    };
  }

  async componentDidMount() {
    // const { navigation } = this.props;

    this.props.error = null;

    // const company = navigation.getParam("company");

    const currentEmail = await AsyncStorage.getItem("current_email");
    const currentPassword = await AsyncStorage.getItem("current_password");
    this.setState({
      // company,
      email: currentEmail,
      password: currentPassword
    });
  }

  async onChangeEmail(text) {
    try {
      this.setState({ email: text });
      await AsyncStorage.setItem("current_email", text);
    } catch (err) {
      //
    }
  }

  async onChangePassword(text) {
    try {
      this.setState({ password: text });
      await AsyncStorage.setItem("current_password", text);
    } catch (err) {
      //
    }
  }

  signInApp = async () => {
    try {
      const company = await AsyncStorage.getItem("company");
      const { email, password } = this.state;

      const {
        navigation: { navigate },
        signIn
      } = this.props;

      const credentials = {
        email,
        password
      };

      signIn(credentials, company, navigate);
    } catch (err) {
      // console.log(err);
    }
  };

  render() {
    const { email, password } = this.state;
    const {
      login: { errorLogin, isFetching }
    } = this.props;

    return (
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Content contentContainerStyle={styles.container}>
          <Image style={styles.image} source={LogoImage} />
          <Form style={styles.form}>
            <Item style={styles.formItem}>
              <Input
                placeholder="Email"
                style={styles.textInput}
                onChangeText={text => this.onChangeEmail(text)}
                value={email}
                placeholderTextColor="gray"
              />
            </Item>
            <Item style={styles.formItem}>
              <Input
                secureTextEntry
                placeholder="Password"
                style={styles.textInput}
                onChangeText={text => this.onChangePassword(text)}
                value={password}
                placeholderTextColor="gray"
              />
            </Item>
            {errorLogin && errorLogin.message && (
              <Text style={styles.textError}>{errorLogin.message}</Text>
            )}
            <Button
              onPress={this.signInApp}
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
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffff",
    justifyContent: "center"
  },
  formItem: {
    paddingTop: 16,
    marginLeft: 32,
    marginRight: 32
  },
  textInput: {
    height: 56,
    fontSize: 20,
    paddingLeft: 16,
    borderColor: "#BDBDBD",
    borderWidth: 1,
    color: "black",
    backgroundColor: "white"
  },
  image: {
    width: 230,
    height: 27,
    alignSelf: "center",
    marginBottom: 32
  },
  textError: {
    color: "red",
    marginLeft: 32
  },
  goButton: {
    width: 0.4 * window.width,
    height: 56,
    backgroundColor: "#4285f4",
    borderRadius: 100,
    marginTop: 32,
    justifyContent: "center",
    alignSelf: "center",
    flexDirection: "row"
  },
  goButtonText: {
    color: "white",
    fontSize: 20
  }
});
