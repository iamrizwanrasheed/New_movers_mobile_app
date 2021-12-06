import React, { useEffect, useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { SafeAreaView, FlatList, Image } from "react-native";
import { View, Text } from "native-base";
import { AsyncStorage } from "react-native";
import { getNotifications, deleteNotification } from "../../api";
import {
  getNotificationsAction,
  removeNotificationAction
} from "../../actions/Moves/notificationAction";
import styles from "./stylesNatives";

function Notifications(props) {
  const [notification, setNotifications] = useState([]);
  const GetNotification = async () => {
    const token = await AsyncStorage.getItem("access_token");
    const response = await getNotifications(token);
    if (response.status === "ok") setNotifications(response.data.reverse());
    props.setRefreshing(false);
  };

  useEffect(() => {
    GetNotification();
  }, []);
  useEffect(() => {
    GetNotification();
  }, [props.refreshing]);

  const deleteItem = async item => {
    const token = await AsyncStorage.getItem("access_token");
    const response = await deleteNotification(token, item.id);
    if (response.status === "ok") GetNotification();
  };

  const Item = ({ title, image, item }) => (
    <View style={styles.item}>
      <View style={styles.header}>
        <Text style={styles.title}>{item.move_name}</Text>
        <Text style={styles.title}>{item.time}</Text>
      </View>
      <View style={styles.contentView}>
        <Image source={{ uri: image }} style={styles.image} />
        <View style={{ width: "100%", paddingLeft: 10 }}>
          <Text style={styles.title}>{item.move_name}</Text>
          <Text style={styles.message}>{item.message}</Text>
        </View>
        <View
          style={{
            width: 30,
            height: 30,
            borderRadius: 20,
            backgroundColor: "#888888",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <FontAwesome
            name={"times"}
            size={20}
            color={"#fff"}
            onPress={() => deleteItem(item)}
          />
        </View>
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <Item title={item.title} image={item.image} item={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={notification}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
}

const mapStateToProps = state => ({
  messages: state.chatMessages,
  notifications: state.notifications
});
const mapDispatchToProps = dispatch => ({
  getNotifications: bindActionCreators(getNotificationsAction, dispatch),
  removeNotification: bindActionCreators(removeNotificationAction, dispatch)
});

const NotificationContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(Notifications);

export default NotificationContainer;
