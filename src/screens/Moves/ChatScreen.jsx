import React, { useEffect, useLayoutEffect } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { getChatroomMessagesAction, sendChatroomMessageAction } from "../../actions/Moves/ChatAction";
import { View, Text } from "native-base";
import { Platform } from "react-native";
import KeyboardSpacer from "react-native-keyboard-spacer";
import { GiftedChat } from "react-native-gifted-chat";

function ChatScreen(props) {

  useLayoutEffect(() => {
    props.getMessages(props.chatroomId)
  }, []);

  useEffect(() => {
    props.getMessages(props.chatroomId)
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
          _id: 1
        }}
      />
      {Platform.OS === "android" ? <KeyboardSpacer /> : null}
    </View>
  );
}

const mapStateToProps = state => ({ messages: state.chatMessages });
const mapDispatchToProps = dispatch => ({
  getMessages: bindActionCreators(getChatroomMessagesAction, dispatch),
  sendMessage: bindActionCreators(sendChatroomMessageAction, dispatch)
});

const ChatContainer = connect(mapStateToProps, mapDispatchToProps)(ChatScreen);

export default ChatContainer;
