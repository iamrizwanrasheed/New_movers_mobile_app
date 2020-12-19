import React, { useEffect, useState, useLayoutEffect, useMemo } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { getChatroomMessagesAction, sendChatroomMessageAction, receivedChatroomMessageAction } from "../../actions/Moves/ChatAction";
import { View, Text } from "native-base";
import { Platform, AsyncStorage } from "react-native";
import KeyboardSpacer from "react-native-keyboard-spacer";
import { GiftedChat } from "react-native-gifted-chat";
import { createConsumer } from '@rails/actioncable';
import { DOMAIN } from '../../constants/ApiOomovers';

global.addEventListener = () => {};
const consumer = createConsumer(`ws://${DOMAIN}/cable?api_only=true`);

function ChatScreen(props) {
  const [userId, setUserId] = useState(null);

  useLayoutEffect(() => {
    props.getMessages(props.chatroomId)
    handleCurrentUser()
  }, []);

  useEffect(() => {
    props.getMessages(props.chatroomId)
    handleCurrentUser()
  }, []);

  const handleCurrentUser = async () => {
    if (props.user.user == null) {
      await loadUser();
    }else if(userId == null){
      setUserId(props.user.user.id)
    }
  }

  const loadUser = async () => {
    const userStorage = await AsyncStorage.getItem("user");
    let currentUser = JSON.parse(userStorage)
    setUserId(currentUser.id);
  }

  const chatChannel = useMemo(() => {
    return consumer.subscriptions.create({ channel: 'MoveRecordChannel', room: 'chat' }, {
      received(data) {
        if(data.chatroom_id == props.chatroomId) {
          let messageData = {
            _id: data.id,
            text: data.body,
            createdAt: data.created_at,
            user: {
              _id: data.user_id,
              name: data.username,
              avatar: data.avatar
            }
          }
          props.receivedMessage(messageData)
        }
      },
    });
  }, []);

  function onSend(messagesLocal) {
    let data = {
      chatroom_id: props.chatroomId,
      body: messagesLocal[0]["text"]
    }
    props.sendMessage(data)
  }

  return (
    <View style={{ flex: 1 }}>
      <Text>{props.messages.count}</Text>
      <GiftedChat
        messages={props.messages}
        onSend={messagesLocal => onSend(messagesLocal)}
        user={{
          _id: userId
        }}
      />
      {Platform.OS === "android" ? <KeyboardSpacer /> : null}
    </View>
  );
}

const mapStateToProps = state => ({ messages: state.chatMessages,
  user: state.user
});
const mapDispatchToProps = dispatch => ({
  getMessages: bindActionCreators(getChatroomMessagesAction, dispatch),
  sendMessage: bindActionCreators(sendChatroomMessageAction, dispatch),
  receivedMessage: bindActionCreators(receivedChatroomMessageAction, dispatch)
});

const ChatContainer = connect(mapStateToProps, mapDispatchToProps)(ChatScreen);

export default ChatContainer;
