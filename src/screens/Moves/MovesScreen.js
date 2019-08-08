import React from 'react';
import Expo from 'expo';
import { Ionicons } from '@expo/vector-icons';
import * as Font from 'expo-font';
import {
  Container,
  Icon,
  Button,
  Body,
  Content,
  Text,
  Card,
  View,
  CardItem,
} from 'native-base';
import {
  StyleSheet,
  Image,
  TouchableOpacity,
  RefreshControl,
  Platform,
  AsyncStorage
} from 'react-native';
import {
  getFormattedDate,
  getCommaSeparatedValues,
} from '../../utils/helperFunction';

export default class MovesScreen extends React.Component {
  constructor() {
    super();
    this.state = {
      fontLoaded: false
    }
  }

  async componentDidMount() {
    const { navigate } = this.props.navigation;
    // Fetch moves from action, dispatching Actions
    this.props.fetchMyMoves(navigate);
  }


  /**
   * Load async Fonts
   */
  async componentWillMount() {
    await Font.loadAsync({
      'roboto-regular': require('../../assets/fonts/Roboto-Regular.ttf'),
      'roboto-bold': require('../../assets/fonts/Roboto-Bold.ttf'),
    });
    // Set fontLoaded to true when Fonts is loaded
    this.setState({ fontLoaded: true });
  }


  /**
   * This function returns the Today: Date() divider if 
   * it index is 0
   * @param {*} idx 
   */
  renderTodayDivider(idx) {
    const { firstTodayIndex } = this.props.moves;
    if (idx == firstTodayIndex) {
      return (
        <View>
          <Text style={styles.todayDividerText}>
            {/*TODO: Find a best way to solve this*/}
            Today:
            {' '}
            {`${new Date().getDate()} ${new Date().toLocaleString('en-us', {
              month: 'long',
            })}`}
          </Text>
          {/* Set styles into styles.borderLineSeparator */}
          <View
            style={{
              borderBottomColor: 'gray',
              borderBottomWidth: 1,
            }}
          />
        </View>
      );
    }
  }

  /**
   * This function return 'for over 24 hours' if the diff between Today and moveTime
   * is greater than 24 hour
   * @param {*} moveTime 
   */
  isGreaterThan24Hours(moveTime) {
    const now = new Date();
    const mtime = new Date(moveTime);
    const diff = (now - mtime) / 1000 / 60 / 60;
    if (diff >= 24) {
      return 'for over 24 hours';
    }
    return null;
  }

  render() {
    const { navigate } = this.props.navigation;
    return (
      <Container>
        <Content
          padder
          refreshControl={(
            <RefreshControl
              refreshing={this.props.moves.isFetching}
              onRefresh={() => this.props.fetchMyMoves(navigate)}
            />
          )}
        >
          {/* TODO: Create a new component: Empty row to receive a string props */}
          {this.props.moves.data
            && !this.props.moves.isFetching
            && this.props.moves.data.length == 0 && (
              <View style={styles.emptyListContainer}>
                <Text style={styles.emptyListMessage}>
                  There are no moves assigned to you!
                </Text>
              </View>
            )}

          {this.props.moves.data
            && !this.props.moves.isFetching
            && this.props.moves.data.length > 0
            && this.state.fontLoaded
            && this.props.moves.data.map((move, idx) => (
              <View key={move.id}>
                {this.renderTodayDivider(idx)}
                <TouchableOpacity
                  onPress={() => this.props.navigation.navigate('MoveDetail', {
                    id: move.id,
                    contractName: move.contract_name,
                    color: move.color,
                    clientName: move.client_name,
                    unconfirmed: move.unconfirmed,
                    moveTime: move.move_time,
                    received: move.received,
                    stage: move.stage,
                    subStage: move.sub_stage,
                    isStart: move.is_start_app,
                    isStop: move.is_stop_app,
                    invoiceSent: move.invoice_sent,
                    invoiceAccepted: move.invoice_accepted,
                    payment: move.payment,
                  })
                  }
                >
                  {/* TODO: Set styles inside styles.cardList */}
                  <Card pointerEvents="none" button style={{ borderRadius: 4, elevation: 2 }}>
                    <CardItem
                      header
                      style={[Platform.OS === 'ios' ? styles.cardItemIOS : styles.cardItemAndroid, { backgroundColor: move.color, }]}
                    >
                      <Text style={styles.cardHeaderText}>
                        {getFormattedDate(move.move_time)}
                        {' '}
                        |
                        {' '}
                        {move.client_name}
                      </Text>
                    </CardItem>

                    {/* TODO: Set styles inside styles.cardList */}
                    <CardItem
                      style={{
                        paddingTop: 5,
                        borderBottomLeftRadius: 4,
                        borderBottomRightRadius: 4,
                      }}
                    >
                      <Body>
                        {move.unconfirmed ? (
                          <Text style={styles.cardConfirmationText}>
                            <Ionicons
                              name="md-warning"
                              size={15}
                              color="#F44336"
                            />
                            {` Unconfirmed by ${move.unconfirmed}`}
                            {' '}
                            {this.isGreaterThan24Hours(move.book_date)}
                          </Text>
                        ) : null}

                        <Text style={styles.cardBasicInfo}>
                          {move.truck_name}
                          ,
                          {' '}
                          {move.estimation_time != ''
                            ? `${move.estimation_time} hours`
                            : ' '}
                        </Text>
                        {move.driver
                          || move.mover_2_name
                          || move.mover_3_name ? (
                            <Text style={styles.cardCollaborators}>
                              {getCommaSeparatedValues(
                                move.lead_name,
                                move.mover_2_name,
                                move.mover_3_name,
                              )}
                            </Text>
                          ) : null}

                        {move.move_type_alert_id
                          || move.move_source_alert_id
                          || move.cargo_alert_id
                          || move.contract_stage_alert_id
                          || move.start_access_alert_id
                          || move.stop_access_alert_id
                          || move.equipment_alert_id
                          || move.time_alert_id
                          || move.payment_alert_id ? (
                            <Text style={styles.cardFooterText}>
                              <Ionicons
                                name="md-alert"
                                size={15}
                                color="#F44336"
                              />
                              {' '}
                              {getCommaSeparatedValues(
                                move.move_type_alert_id,
                                move.move_source_alert_id,
                                move.cargo_alert_id,
                                move.contract_stage_alert_id,
                                move.start_access_alert_id,
                                move.stop_access_alert_id,
                                move.equipment_alert_id,
                                move.time_alert_id,
                                move.payment_alert_id,
                              )}
                            </Text>
                          ) : null}
                      </Body>
                    </CardItem>
                  </Card>
                </TouchableOpacity>
              </View>
            ))}
        </Content>
      </Container>
    );
  }
}

const styles = StyleSheet.create({
  cardHeaderText: {
    color: 'white',
    fontFamily: 'roboto-bold',
  },
  cardFooterText: {
    fontSize: 13,
    color: '#7a7a7a',
    marginTop: 7,
  },
  cardConfirmationText: {
    fontFamily: 'roboto-bold',
    fontSize: 13,
    color: '#7a7a7a',
    fontWeight: 'bold',
    marginBottom: 7,
  },
  cardBasicInfo: {
    color: 'black',
    fontFamily: 'roboto-regular',
  },
  cardCollaborators: {
    color: 'black',
    fontFamily: 'roboto-regular',
  },
  cardItemIOS: {
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    padding: 2,
  },
  cardItemAndroid: {
    height: 40,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    padding: 2,
  },
  todayDividerText: {
    color: 'gray',
    fontSize: 12,
    alignSelf: 'center',
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyListMessage: {
    textAlign: 'center',
    marginTop: '50%',
    color: 'gray',
  },
});

MovesScreen.navigationOptions = ({ navigation }) => ({
  headerTitle: (
    <Body>
      {navigation.state.routeName == 'Moves' ? (
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Image
            source={require('../../images/logo.png')}
            style={{
              width: 138, height: '100%', resizeMode: 'contain',
            }}
          />
        </View>
      ) : (
          <Text
            style={{
              fontSize: 20,
              color: 'gray',
              fontWeight: 'bold',
              marginLeft: 10,
              alignSelf: 'flex-start',
            }}
          >
            Past Moves
        </Text>
        )}
    </Body>),
  headerLeft: (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button transparent onPress={() => navigation.openDrawer()}>
        <Icon name="menu" style={{ color: 'gray', fontSize: 26 }} />
      </Button>
    </View>
  ),
  headerRight: (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button transparent>
        <Icon
          name="ios-notifications-outline"
          style={{ color: 'white', fontSize: 26 }}
          // style={{ color: 'gray', fontSize: 26 }}
        />
      </Button>
    </View>
  ),
});
