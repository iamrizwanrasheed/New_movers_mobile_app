import React, { useEffect, useState } from "react";
import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  SafeAreaView,
  FlatList,
  Image,
  TouchableWithoutFeedback
} from "react-native";
import { View, Text } from "native-base";
import { AsyncStorage } from "react-native";
import { getNotifications, deleteNotification } from "../../api";
import {
  getNotificationsAction,
  removeNotificationAction
} from "../../actions/Moves/notificationAction";
import styles from "./stylesNatives";
import { handleNotificationPress } from "../../utils/navigation";
import { getHourAMPM } from "../../utils/helperFunction";

function Notifications(props) {
  const [notification, setNotifications] = useState([]);
  const GetNotification = async () => {
    const token = await AsyncStorage.getItem("access_token");
    const response = await getNotifications(token);
    if (response.status === "ok") setNotifications(response.data);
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

  const Item = ({ image, item }) => (
    <View style={styles.item}>
      <View style={styles.header}>
        <View style={styles.iconHeader}>
          <FontAwesome
            name="truck"
            size={20}
            color="#888888"
            style={{ paddingRight: 5 }}
          />
          <Text style={styles.title}>{item.move_name}</Text>
          {item.is_oo_move && (
            <FontAwesome name="heart" size={18} color="#e74c3c" />
          )}
        </View>
        <Text style={styles.title}>
          {getHourAMPM(item.time) + item.time?.slice(2)}
        </Text>
      </View>
      <View style={styles.contentView}>
        {!image && (
          <FontAwesome
            name="user-circle"
            size={40}
            color="#888888"
            style={styles.image}
          />
        )}
        {image && <Image source={{ uri: image }} style={styles.image} />}
        <TouchableWithoutFeedback
          onPress={() => handleNotificationPress(item.move_id)}
        >
          <View style={{ width: "100%", paddingLeft: 10 }}>
            <Text style={styles.titleName}>{item.user_name}</Text>
            <Text style={styles.message}>{item.message}</Text>
          </View>
        </TouchableWithoutFeedback>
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
            name="times"
            size={20}
            color="#fff"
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
