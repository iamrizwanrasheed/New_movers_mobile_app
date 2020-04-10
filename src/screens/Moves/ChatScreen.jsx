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

// export default class ChatScreen extends React.Component {
//   static navigationOptions = ({ navigation }) => ({
//     title: "Chat",
//     headerTintColor: "#fff",
//     headerStyle: {
//       backgroundColor: navigation.getParam("color")
//     }
//   });

//   constructor(props) {
//     super(props);
//     this.state = {
//       messages: []
//     };
//   }

//   UNSAFE_componentWillMount() {
//     this.setState({
//       messages: [
//         {
//           _id: 1,
//           text: "Hello developer",
//           createdAt: new Date(),
//           user: {
//             _id: 2,
//             name: "React Native",
//             avatar: "https://placeimg.com/140/140/any"
//           }
//         }
//       ]
//     });
//   }

//   onSend(messages = []) {
//     this.setState(previousState => ({
//       // messages: GiftedChat.append(previousState.messages, [{ ...messages[0], sent: true, image: 'https://i.ytimg.com/vi/EK_glgkT42g/hqdefault.jpg' }]),
//       messages: GiftedChat.append(previousState.messages, messages)
//     }));
//   }

//   render() {
//     return (
//       <View style={{ flex: 1 }}>
//         <GiftedChat
//           messages={this.state.messages}
//           onSend={messages => this.onSend(messages)}
//           user={{
//             _id: 1
//           }}
//         />
//         {Platform.OS === "android" ? <KeyboardSpacer /> : null}
//       </View>
//     );
//   }
// }
