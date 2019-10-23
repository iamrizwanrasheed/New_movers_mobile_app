import React from 'react';
import { ImageBackground, View, AsyncStorage } from 'react-native';
import { Ionicons, FontAwesome, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  Container, Content, Text, List, ListItem,
} from 'native-base';

let app = require('../../../app.json');

const routes = [
  {
    route: 'Moves',
    title: 'Upcoming Moves',
    icon: 'truck',
    iconType: 'MaterialCommunityIcons',
  },
  {
    route: 'PastMoves',
    title: 'Past Moves',
    icon: 'truck',
    iconType: 'FontAwesome',
  },
  {
    route: 'Statement',
    title: 'Statement',
    icon: 'file-invoice-dollar',
    iconType: 'FontAwesome5',
  },
  {
    route: 'Schedule',
    title: 'Schedule',
    icon: 'calendar',
    iconType: 'FontAwesome',
  },
  {
    route: 'Logout',
    title: 'Logout',
    icon: 'md-log-out',
    iconType: 'Ionicons',
  },
];
export default class SideBar extends React.Component {
  logout() {
    AsyncStorage.clear();
    this.props.navigation.navigate('Login');
  }

  render() {
    return (
      <Container>
        <Content>
          <View
            style={{
              flex: 1,
              height: 100,
              paddingTop: 20,
              marginTop: 24
            }}
          >
            <ImageBackground
              source={require('../../images/logo_dark.png')}
              style={{
                height: '100%',
              }}
            />
          </View>
          <View style={{ flex: 1, paddingTop: 10 }}>
            <List
              dataArray={routes}
              renderRow={data => (
                <ListItem
                  button
                  onPress={() => (data.route == 'Logout'
                    ? this.logout()
                    : this.props.navigation.navigate(data.route))
                  }
                >
                  {data.iconType === 'Ionicons' && (
                    <Ionicons name={data.icon} size={20} color="gray" />
                  )}

                  {data.iconType === 'MaterialCommunityIcons' && (
                    <MaterialCommunityIcons name={data.icon} size={20} color="gray" />
                  )}

                  {data.iconType === 'FontAwesome' && (
                    <FontAwesome name={data.icon} size={18} color="gray" />
                  )}

                  {data.iconType === 'FontAwesome5' && (
                      <FontAwesome5 name={data.icon} size={18} color="gray" />
                  )}
                  <Text style={{ marginLeft: 5 }}>{data.title}</Text>
                </ListItem>
              )}
            />
          </View>
          <Text style={{color: '#ccc', fontSize: 14, marginLeft: 16, marginTop: 16}}>{'Version ' + app.expo.version}</Text>
        </Content>
      </Container>
    );
  }
}
