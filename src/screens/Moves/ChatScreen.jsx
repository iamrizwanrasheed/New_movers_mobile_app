import React, { useEffect, useState, useLayoutEffect, useMemo } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import {
  getChatroomMessagesAction,
  sendChatroomMessageAction,
  receivedChatroomMessageAction
} from "../../actions/Moves/ChatAction";
import { View, Text } from "native-base";
import { AsyncStorage } from "react-native";
import {
  GiftedChat,
  Send,
  InputToolbar,
  Bubble,
  Actions
} from "react-native-gifted-chat";
import { createConsumer } from "@rails/actioncable";
import { DOMAIN } from "../../constants/ApiOomovers";
import { Entypo } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { ChatImages } from "../../api";

global.addEventListener = () => {};
const consumer = createConsumer(`ws://${DOMAIN}/cable?api_only=true`);

function ChatScreen(props) {
  const [userId, setUserId] = useState(null);

  useLayoutEffect(() => {
    props.getMessages(props.chatroomId);
    handleCurrentUser();
  }, []);

  useEffect(() => {
    props.getMessages(props.chatroomId);
    handleCurrentUser();
  }, []);

  useEffect(() => {
    (async () => {
      if (Platform.OS !== "web") {
        const {
          status
        } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== "granted") {
          alert("Sorry, we need camera roll permissions to make this work!");
        }
      }
    })();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      aspect: [4, 3],
      quality: 1
    });
    if (!result.cancelled) {
      let localUri = result?.uri;
      let filename = localUri.split('/').pop();
      const formdata = new FormData();
      formdata.append("chatroom_id", props.chatroomId);
      formdata.append("chatroom_name", "crew");
      formdata.append("avatar", {
        name: `${filename}.png`,
        type: "image/png",
        uri: Platform.OS !== "android" ? "file://" + localUri : localUri
      });
      await ChatImages(formdata).then(res => {
        if (res?.status === "ok") {
          console.log("res successful");
        } else {
          console.log("failed");
        }
      });
    }
  };

  const handleCurrentUser = async () => {
    if (props.user.user == null) {
      await loadUser();
    } else if (userId == null) {
      setUserId(props.user.user.id);
    }
  };

  const loadUser = async () => {
    const userStorage = await AsyncStorage.getItem("user");
    let currentUser = JSON.parse(userStorage);
    setUserId(currentUser.id);
  };

  const chatChannel = useMemo(() => {
    return consumer.subscriptions.create(
      { channel: "MoveRecordChannel", room: "chat" },
      {
        received(data) {
          if (data.chatroom_id == props.chatroomId) {
            let messageData = {
              _id: data.id,
              text: data.body,
              createdAt: data.created_at,
              user: {
                _id: data.user_id,
                name: data.username,
                avatar: data.avatar
              }
            };
            props.receivedMessage(messageData);
          }
        }
      }
    );
  }, []);

  function onSend(messagesLocal) {
    let data = {
      chatroom_id: props.chatroomId,
      body: messagesLocal[0]["text"]
    };
    props.sendMessage(data);
  }

  function renderSend(props) {
    return (
      <Send {...props} containerStyle={{ borderWidth: 0 }}>
        <View
          style={{
            marginRight: 8,
            marginBottom: 6,
            width: 35,
            height: 35,
            backgroundColor: "#4285f4",
            borderRadius: 50
          }}
        >
          <Entypo
            name="paper-plane"
            size={20}
            color="white"
            style={{ marginLeft: 6, marginTop: 6 }}
          />
        </View>
      </Send>
    );
  }

  const renderInputToolbar = props => {
    return (
      <InputToolbar
        {...props}
        placeholder="New message..."
        containerStyle={{
          marginLeft: 5,
          marginRight: 5,
          borderWidth: 0.5,
          borderColor: "#cccccc",
          borderRadius: 50,
          marginBottom: 16,
          borderWidth: 1,
          borderTopWidth: 1,
          borderTopColor: "#cccccc",
          paddingTop: 3
        }}
      />
    );
  };

  function renderActions(props) {
    return (
      <Actions
      {...props}
      options={{
          ['Image']: async (props) => {
              try {
                pickImage()
                 console.log("image file",result)
              } catch (e) {
                  if (ImagePicker.isCancel(e)) {
                      console.log("User cancelled!")
                  } else {
                      throw e;
                  }
              }

          },
          ['Document']: async (props) => {
              try {
                pickImage()
                 console.log("image file",result)
              } catch (e) {
                  if (ImagePicker.isCancel(e)) {
                      console.log("User cancelled!")
                  } else {
                      throw e;
                  }
              }

          },
          Cancel: (props) => { console.log("Cancel") }
      }}
      icon={()=>(
           <Entypo
            name={"attachment"}
            size={22}
            color={"#aaa"}
          />)}
  />
    );
  }

  const renderBubble = props => {
    return (
      <Bubble
        {...props}
        wrapperStyle={{
          left: {
            backgroundColor: "white",
            borderColor: "#eeeeee",
            borderWidth: 1
          },
          right: {
            backgroundColor: "#eeeeee"
          }
        }}
        textStyle={{
          right: {
            color: "#555"
          },
          left: {
            color: "#555"
          }
        }}
        timeTextStyle={{
          right: { color: "#444444" }
        }}
        usernameStyle={{
          fontSize: 10,
          textTransform: "uppercase",
          marginTop: 3
        }}
      />
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Text>{props.messages.count}</Text>
      <GiftedChat
        renderUsernameOnMessage={true}
        renderInputToolbar={renderInputToolbar}
        alwaysShowSend={true}
        renderSend={renderSend}
        renderBubble={renderBubble}
        renderActions={renderActions}
        messages={props.messages}
        onSend={messagesLocal => onSend(messagesLocal)}
        user={{
          _id: userId
        }}
        listViewProps={{
          style: {
            marginBottom: 26
          }
        }}
      />
    </View>
  );
}

const mapStateToProps = state => ({
  messages: state.chatMessages,
  user: state.user
});
const mapDispatchToProps = dispatch => ({
  getMessages: bindActionCreators(getChatroomMessagesAction, dispatch),
  sendMessage: bindActionCreators(sendChatroomMessageAction, dispatch),
  receivedMessage: bindActionCreators(receivedChatroomMessageAction, dispatch)
});

const ChatContainer = connect(mapStateToProps, mapDispatchToProps)(ChatScreen);

export default ChatContainer;
