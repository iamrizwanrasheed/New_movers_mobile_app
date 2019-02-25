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

export default class LoginScreen extends React.Component {
  constructor() {
    super();
    this.state = {
      company: "",
      email: "",
      password: "",
      errors: []
    };
  }

  async componentDidMount() {
    this.props.error = null;
    const company = this.props.navigation.getParam("company");
    const current_email = await AsyncStorage.getItem("current_email");
    const current_password = await AsyncStorage.getItem("current_password");
    this.setState({
      company: company,
      email: current_email,
      password: current_password
    });
  }

  signIn = () => {
    const { navigate } = this.props.navigation;
    const credentials = {
      email: this.state.email,
      password: this.state.password
    };
    this.props.signIn(credentials, this.state.company, navigate);
  };

  render() {
    return (
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Content contentContainerStyle={styles.container}>
          <Image
            style={styles.image}
            source={require("../../images/logo.png")}
          />
          <Form style={styles.form}>
            <Item style={styles.formItem}>
              <Input
                placeholder="Email"
                style={styles.textInput}
                onChangeText={text => this.setState({ email: text })}
                value={this.state.email}
                placeholderTextColor="gray"
              />
            </Item>
            <Item style={styles.formItem}>
              <Input
                secureTextEntry={true}
                placeholder="Password"
                style={styles.textInput}
                onChangeText={text => this.setState({ password: text })}
                value={this.state.password}
                placeholderTextColor="gray"
              />
            </Item>
            <Text style={styles.textError}>{this.props.login.error}</Text>
            <Button
              onPress={this.signIn}
              disabled={this.props.login.isFetching}
              style={styles.goButton}
            >
              <Text uppercase={false} style={styles.goButtonText}>
                Login
              </Text>
              {this.props.login.isFetching && (
                <ActivityIndicator
                  animating={true}
                  color="#ffff"
                  size="small"
                />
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

LoginScreen.navigationOptions = ({ navigation }) => {
  return {
    title:
      navigation.getParam("company"),
    headerTintColor: "grey"
  };
};

