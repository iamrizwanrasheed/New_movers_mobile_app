import React, { useEffect } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { SafeAreaView, FlatList, Image } from "react-native";
import { View, Text } from "native-base";

import { getNotificationsAction, removeNotificationAction } from "../../actions/Moves/notificationAction";
import styles from "./stylesNatives";

function Notifications(props) {
  useEffect(() => {
    props.getNotifications()
  }, []);

  const deleteItem = (item) => {
    props.removeNotification(item.id);
  }

  const Item = ({ title, image, item }) => (
    <View style={styles.item}>
      <View style={styles.header}>
        <Text style={styles.title}>{item.move_name}</Text>
        <Text style={styles.title}>{item.time}</Text>
      </View>
      <View style={styles.contentView}>
        <Image source={{uri: image}} style = {styles.image}/>
        <Text style={styles.message}>{item.message}</Text>
        <FontAwesome
          name={'trash-o'}
          size={20}
          color={'gray'}
          style={{ top: 3 }}
          onPress={() => deleteItem(item)}
        />
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <Item title={item.title} image={item.image} item={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={props.notifications}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
}

const mapStateToProps = state => ({ messages: state.chatMessages,
  notifications: state.notifications
});
const mapDispatchToProps = dispatch => ({
  getNotifications: bindActionCreators(getNotificationsAction, dispatch),
  removeNotification: bindActionCreators(removeNotificationAction, dispatch),
});

const NotificationContainer = connect(mapStateToProps, mapDispatchToProps)(Notifications);

export default NotificationContainer;
