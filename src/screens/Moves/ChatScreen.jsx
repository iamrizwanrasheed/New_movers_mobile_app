import React, { useEffect, useState } from "react";
import { View } from "native-base";
import { Platform } from "react-native";
import KeyboardSpacer from "react-native-keyboard-spacer";
import { GiftedChat } from "react-native-gifted-chat";

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: "Hello developer",
        createdAt: new Date(),
        user: {
          _id: 2,
          name: "React Native",
          avatar: "https://placeimg.com/140/140/any"
        }
      }
    ]);
  }, []);

  function onSend(messagesLocal = []) {
    setMessages(GiftedChat.append(messages, messagesLocal));
  }

  return (
    <View style={{ flex: 1 }}>
      <GiftedChat
        messages={messages}
        onSend={messagesLocal => onSend(messagesLocal)}
        user={{
          _id: 1
        }}
      />
      {Platform.OS === "android" ? <KeyboardSpacer /> : null}
    </View>
  );
}

ChatScreen.navigationOptions = ({ navigation }) => ({
  title: "Chat",
  headerTintColor: "#fff",
  headerStyle: {
    backgroundColor: navigation.getParam("color")
  }
});
