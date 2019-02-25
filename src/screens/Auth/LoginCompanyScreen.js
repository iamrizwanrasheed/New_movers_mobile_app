import React from 'react';
import {
  StyleSheet,
  Dimensions,
  Image,
  AsyncStorage,
  KeyboardAvoidingView,
} from 'react-native';

import {
  Content, Form, Item, Input, Button, Text,
} from 'native-base';

const window = Dimensions.get('window');

export default class LoginCompanyScreen extends React.Component {
  constructor() {
    super();
    this.state = {
      company: '',
    };
  }

  async componentDidMount() {
    this.props.error = null;
    const company = await AsyncStorage.getItem('company');
    this.setState({
      company,
    });
  }

  gotToNextStep = () => {
    const { company } = this.state
    const { navigate } = this.props.navigation;
    if (company) {
      navigate('Login', {
        company: this.state.company
      });
    }
  }

  render() {
    return (
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <Content contentContainerStyle={styles.container}>
          <Image
            style={styles.image}
            source={require('../../images/logo.png')}
          />
          <Form style={styles.form}>
            <Item style={styles.formItem}>
              <Input
                placeholder="Company Name"
                style={styles.textInput}
                onChangeText={text => this.setState({ company: text })}
                value={this.state.company}
                placeholderTextColor="gray"
              />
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    justifyContent: 'center',
  },
  formItem: {
    paddingTop: 16,
    marginLeft: 32,
    marginRight: 32,
  },
  textInput: {
    height: 56,
    fontSize: 20,
    paddingLeft: 16,
    borderColor: '#BDBDBD',
    borderWidth: 1,
    color: 'black',
    backgroundColor: 'white',
  },
  image: {
    width: 230,
    height: 27,
    alignSelf: 'center',
    marginBottom: 32,
  },
  textError: {
    color: 'red',
    marginLeft: 32,
  },
  goButton: {
    width: 0.4 * window.width,
    height: 56,
    backgroundColor: '#4285f4',
    borderRadius: 100,
    marginTop: 32,
    justifyContent: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
  },
  goButtonText: {
    color: 'white',
    fontSize: 20,
  },
});

LoginCompanyScreen.navigationOptions = ({ navigation }) => {
  return {
    header: null
  };
};
