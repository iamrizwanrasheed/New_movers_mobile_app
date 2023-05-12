import React, { useEffect, useState } from "react";
import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  SafeAreaView,
  Image,
  TouchableWithoutFeedback,
  TouchableOpacity
} from "react-native";
import { FlashList } from "@shopify/flash-list";
import { View, Text } from "native-base";
// import { AsyncStorage } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getNotifications, deleteNotification } from "../../api";
import {
  getNotificationsAction,
  removeNotificationAction
} from "../../actions/Moves/notificationAction";
import styles from "./stylesNatives";
import { handleNotificationPress } from "../../utils/navigation";
import { getDateTimeAMPM } from "../../utils/helperFunction";
import { useFocusEffect } from "@react-navigation/native";

function Notifications(props) {
  const [notification, setNotifications] = useState([]);
  const GetNotification = async () => {
    const token = await AsyncStorage.getItem("access_token");
    const response = await getNotifications(token);
    if (response.status === "ok") setNotifications(response.data);
    props.setRefreshing(false);
  };

  useFocusEffect(
    React.useCallback(() => {
      props.setRefreshing(true);
      GetNotification()
      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [])
  );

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
          {!item.is_oo_move ?
          <FontAwesome
            name="truck"
            size={16}
            color="#888888"
            style={{ paddingRight:3,paddingTop:2 }}
          />:(
          <View style={{paddingRight:3,paddingTop:2}}>
          <FontAwesome name="heart" size={16} color="#bf0a30"/>
          </View>)}
          <Text style={styles.title}>{item.move_name}</Text>
        </View>
        <Text style={styles.title}>
          {getDateTimeAMPM(item.time)}
        </Text>
      </View>
      <View style={styles.contentView}>
        {!image && (<Image source={require("../../assets/images/default_profile.png")} style={styles.image}/>
        )}
        {image && <Image source={{ uri: image }} style={styles.image} />}
        <TouchableWithoutFeedback
          onPress={() => handleNotificationPress(item.move_id)}
        >
          <View style={{ width: "100%", paddingLeft: 10 }}>
            <Text style={styles.titleName}>{item.author_name}</Text>
            <Text style={styles.message}>{item.message}</Text>
          </View>
        </TouchableWithoutFeedback>
        <TouchableOpacity style={styles.removeIcon} onPress={() => deleteItem(item)}>
          <FontAwesome
            name="times"
            size={18}
            color="#fff"
          />
          </TouchableOpacity>
      </View>
    </View>
  );

  const renderItem = ({ item }) => (
    <Item title={item.title} image={item.image} item={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlashList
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
