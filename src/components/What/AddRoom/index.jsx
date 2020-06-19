import React from "react";
import {
  Content,
  Form,
  Item,
  Input,
  Button,
  Textarea,
  Picker,
  Icon,
  Segment,
  CheckBox,
  Body
} from "native-base";
import {
  StyleSheet,
  View,
  Modal,
  Text,
  TouchableOpacity,
  Image
} from "react-native";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import {
  ContainerWhatSection,
  ContentValuesWhatSection,
  Label,
  TextAddress,
  TagValue
} from "./styles";
import {
  API_OOMOVERS_URL,
  API_OOMOVERS_KEY,
  API_GLOBAL_OOMOVERS_URL,
  API_OOMOVERS_CUSTOM_URL,
  API_OTHER_COMPANY_KEY
  // API_GLOBAL_OOMOVERS_CUSTOM_URL
} from "../../../constants/ApiOomovers";
import styles from "./styles";
import { ScrollView } from "react-native-gesture-handler";

class AddRoomDetails extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedData: [],
      dataList: []
    };
    // console.log(this.props.RoomList,'testroom');
  }
  componentDidMount() {
    // console.log(this.props.RoomList,'testroom');
    // console.log('props', this.props)
    this.setState({ dataList: this.props.RoomList });
  }
  AddSelectRooms = (item, key) => {
    // console.log(item,'key',key);

    this.state.dataList[key].count = this.state.dataList[key].count + 1;
    // console.log(this.state.dataList)
    this.setState({ dataList: this.state.dataList });
  };
  MinusSelectRooms = (item, key) => {
    // console.log(item,'key',key);
    this.state.dataList[key].count = this.state.dataList[key].count - 1;
    // console.log(this.state.dataList)
    this.setState({ dataList: this.state.dataList });
  };
  render() {
    return (
      <Modal
        transparent={true}
        animationType={"none"}
        visible={this.props.show}
        onRequestClose={() => {
          console.log("close modal");
        }}
      >
        <View style={styles.modalBackground}>
          <View
            style={{
              flexDirection: "row",
              height: 80,
              backgroundColor: "white"
            }}
          >
            <View style={{ flex: 1, justifyContent: "flex-end" }}>
              <TouchableOpacity
                style={{ width: 30, height: 30, marginLeft: 15 }}
                onPress={() => {
                  this.props.back();
                }}
              >
                <Text style={{ color: "white", fontSize: 20 }}>
                  <FontAwesome5 name="arrow-left" size={20} color="#888888" />
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                flex: 2,
                alignItems: "center",
                justifyContent: "flex-end"
              }}
            >
              <Text
                style={{
                  color: "#666666",
                  fontFamily: "OpenSans-bold",
                  fontSize: 16,
                  fontWeight: "600",
                  padding: 8
                }}
              >
                Add Rooms
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                alignItems: "center",
                justifyContent: "flex-end"
              }}
            >
              <TouchableOpacity
                style={{
                  marginRight: 10,
                  backgroundColor: "#4285f4",
                  height: 40,
                  width: 80,
                  borderRadius: 40
                }}
                onPress={() => {
                  this.props.Done(this.state.dataList);
                }}
              >
                <Text
                  style={{
                    textAlign: "center",
                    color: "white",
                    fontSize: 16,
                    padding: 8,
                    fontWeight: "600",
                    fontFamily: "OpenSans-bold"
                  }}
                >
                  {/* <Icon style={{fontSize:16,textAlign:'center',color:'white' }}type="FontAwesome" name='check' /> */}
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{
              backgroundColor: "white",
              flex: 1,
              marginTop: 20,
              margin: 15
            }}
          >
            {this.state.dataList.map((item, key) => {
              // console.log('https://oomovers.bookamove.com'+item.image);
              return (
                <View
                  key={key}
                  style={{
                    flexDirection: "row",
                    marginBottom: 10,
                    backgroundColor: item.count > 0 ? "white" : "#fbfbfb",
                    borderRadius: 10,
                    borderColor: item.count > 0 ? "blue" : "transparent",
                    borderWidth: 2
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: "row", marginLeft: 10 }}>
                      <Image
                        style={{ width: 60, height: 60, margin: 10 }}
                        source={{
                          uri: "https://oomovers.bookamove.com" + item.image
                        }}
                      />
                      <View
                        style={{
                          flex: 1,
                          justifyContent: "space-around",
                          marginLeft: 15
                        }}
                      >
                        <Text style={{ fontFamily: "OpenSans-bold" }}>
                          {item.name}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ flex: 1, justifyContent: "space-around" }}>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "flex-end"
                      }}
                    >
                      <View
                        style={{
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center"
                        }}
                      >
                        {item.count > 0 ? (
                          <TouchableOpacity
                            style={{
                              backgroundColor: "#aaaaaa",
                              height: 35,
                              width: 35,
                              borderRadius: 30,
                              justifyContent: "space-around"
                            }}
                            onPress={() => {
                              this.MinusSelectRooms(item, key);
                            }}
                          >
                            <Icon
                              style={{
                                fontSize: 16,
                                textAlign: "center",
                                color: "white"
                              }}
                              type="FontAwesome5"
                              name="minus"
                            />
                          </TouchableOpacity>
                        ) : null}
                      </View>

                      <View
                        style={{
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center"
                        }}
                      >
                        <View
                          style={{
                            height: 50,
                            width: 50,
                            borderRadius: 50,
                            borderColor: "#ccc",
                            borderWidth: 1,
                            justifyContent: "space-around"
                          }}
                        >
                          <Text
                            style={{
                              fontFamily: "OpenSans-bold",
                              textAlign: "center"
                            }}
                          >
                            {item.count}
                          </Text>
                        </View>
                      </View>
                      <View
                        style={{
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center"
                        }}
                      >
                        <TouchableOpacity
                          style={{
                            backgroundColor: "#4285f4",
                            textAlign: "center",
                            height: 35,
                            width: 35,
                            borderRadius: 30,
                            justifyContent: "center",
                            alignItems: "center"
                          }}
                          onPress={() => {
                            this.AddSelectRooms(item, key);
                          }}
                        >
                          <Icon
                            style={{
                              fontSize: 16,
                              textAlign: "center",
                              color: "white"
                            }}
                            type="FontAwesome5"
                            name="plus"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </Modal>
    );
  }
}

export default AddRoomDetails;
