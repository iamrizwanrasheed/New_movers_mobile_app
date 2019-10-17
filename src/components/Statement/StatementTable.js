import React from 'react';
import { Text, View } from "native-base";
import * as Font from "expo-font";
import { StyleSheet, FlatList } from "react-native";

const styles = StyleSheet.create({
  header: {
    width: '100%',
    height: 50,
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#eeeeee',
    borderBottomWidth: 1,
    borderColor: '#cccccc',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerText: {
    color: '#444444',
    fontWeight: 'bold',
    fontSize: 11,
    overflow: 'hidden'
  },
  blockSmall: {
    width: '16%'
  },
  block: {
    width: '16%'
  },
  greyBoldText: {
    color: '#444444',
    fontWeight: 'bold',
    fontSize: 12,
    overflow: 'hidden'
  },
  textCenter: {
    textAlign: 'center'
  },
  textRight: {
    textAlign: 'right'
  },
  dataView: {
    marginTop: 15,
    textAlign: 'center'
  },
  dataText: {
    textAlign: 'center',
    fontSize: 16,
    color: 'grey'
  },
  dataContainer: {
    width: '100%',
    paddingHorizontal: 10
  },
  dataSubContainer: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderColor: '#cccccc',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  dataTopView: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  dataBottomView: {
    width: '100%'
  },
  blockAlignment: {
    flex: 1,
    flexDirection: 'column'
  },
  greyText: {
    color: '#444444',
    fontSize: 12,
    overflow: 'hidden'
  },
  notesText: {
    fontSize: 12,
    color: 'gray'
  }
});

export default class StatementTable extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      fontLoaded: false,
    }
  }

  async componentWillMount() {
    await Font.loadAsync({
      'roboto-regular': require('../../assets/fonts/Roboto-Regular.ttf'),
      'roboto-bold': require('../../assets/fonts/Roboto-Bold.ttf'),
    });
    this.setState({ fontLoaded: true });
  }

  renderItem(item) {
    return <View style={styles.dataContainer}>
      {console.warn('this')}
      <View style={styles.dataSubContainer}>
        <View style={styles.dataTopView}>
          <View style={styles.blockSmall}>
            <Text style={styles.greyText} numberOfLines={1}>
              {item.move_contract_name || ''}
            </Text>
          </View>
          <View style={styles.blockSmall}>
            <Text style={styles.greyText} numberOfLines={1}>
              {item.date || ''}
            </Text>
          </View>
          <View style={styles.blockSmall}>
            <Text style={styles.greyText} numberOfLines={1}>
              {(item.share_type && (item.share_type)) || ''}
            </Text>
          </View>
          <View style={styles.block}>
            <Text style={[styles.greyText, styles.textCenter]} numberOfLines={1}>
              {(item.share && ('$' + item.share)) || ''}
            </Text>
          </View>
          <View style={styles.block}>
            <Text style={[styles.greyBoldText, styles.textRight]} numberOfLines={1}>
              {(item.cash && ('$' + item.cash)) || ''}
            </Text>
          </View>
          <View style={styles.block}>
            <Text style={[styles.greyBoldText, styles.textRight]} numberOfLines={1}>
              {(item.total_balance && ('$' + item.total_balance)) || ''}
            </Text>
          </View>
        </View>
        {item.note && <View style={styles.dataBottomView}>
          <Text style={styles.notesText}>
            {item.note || ''}
          </Text>
        </View>}
      </View>
    </View>
  }

  render() {
    const { data, loading } = this.props;
    console.warn('999999999999999999999999', this.props)
    return (
      <View>
        <View style={styles.header}>
          <View style={styles.blockSmall}>
            <Text style={styles.headerText}>SOURCE</Text>
          </View>
          <View style={styles.blockSmall}>
            <Text style={styles.headerText}>DATE</Text>
          </View>
          <View style={styles.block}>
            <Text style={[styles.headerText, styles.textCenter]}>TYPE</Text>
          </View>
          <View style={styles.block}>
            <Text style={[styles.headerText, styles.textRight]}>SHARE</Text>
          </View>
          <View style={styles.block}>
            <Text style={[styles.headerText, styles.textRight]}>AMOUNT</Text>
          </View>
          <View style={styles.block}>
            <Text style={[styles.headerText, styles.textRight]}>Receivable</Text>
          </View>
        </View>
        {!loading && (data && (data.length > 0)) && <FlatList
          data={data}
          renderItem={({ item }) => this.renderItem(item)}
          keyExtractor={item => item.date}
        />}
        {!loading && (!data || (data && data.length < 1)) && <View style={styles.dataView}>
          <Text style={styles.dataText}>
            There are no statements
                    </Text>
        </View>}
      </View>
    )
  }
}
