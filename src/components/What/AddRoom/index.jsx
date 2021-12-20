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
  View,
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
import { updateRooms } from "../../../screens/Moves/MoveDetailScreen/submitFunctions";

class AddRoomDetails extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      selectedData: [],
      dataList: [],
      stateData:[],
      whatRoomsDetails:[],
    };
    // console.log(this.props.RoomList,'testroom');
  }
  componentDidMount() {
    // console.log(this.props.RoomList,'testroom');
    // console.log('props', this.props)
    this.setState({ dataList: this.props.RoomList });
    this.setState({ stateData: this.props.stateData });
    this.setState({ whatRoomsDetails: this.props.whatRoomsDetails });

  }
  AddSelectRooms = (item, key) => {
    // console.log('key',key);

    this.state.dataList[key].count = this.state.dataList[key].count + 1;
    // console.log(this.state.dataList)
    updateRooms({item,stateData:this.props.stateData,whatRoomsDetails: this.props.whatRoomsDetails})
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
        <View style={styles.modalBackground}>
          <View style={styles.header}>
              <TouchableOpacity
                style={styles.back}
                onPress={() => {
                  this.props.back();
                }}
              >
                <Text style={{ color: "white", fontSize: 20 }}>
                  <FontAwesome5 name="arrow-left" size={20} color="#888888" />
                </Text>
              </TouchableOpacity>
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
              <TouchableOpacity
                style={{
                  marginRight: 10,
                  backgroundColor: "#4285f4",
                  height: 40,
                  width: 80,
                  borderRadius: 40
                }}
                onPress={() => {
                  this.props.Done();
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
                    <View style={{ flexDirection: "row", marginLeft: 8 }}>
                      <Image
                        style={{ width: 60, height: 60, margin: 8,marginLeft:0 }}
                        source={{
                          uri:item.image
                        }}
                      />
                      <View
                        style={{
                          flex: 1,
                          justifyContent: "space-around",
                          marginLeft: 10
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
                        {/* {item.count > 0 ? (
                          <TouchableOpacity
                            style={{
                              backgroundColor: "#aaaaaa",
                              height: 30,
                              width: 30,
                              borderRadius: 20,
                              justifyContent: "space-around"
                            }}
                            onPress={() => {
                              // this.MinusSelectRooms(item, key);
                              console.log("items")
                            }}
                          >
                            <Icon
                              style={{
                                fontSize: 14,
                                textAlign: "center",
                                color: "white"
                              }}
                              type="FontAwesome5"
                              name="minus"
                            />
                          </TouchableOpacity>
                        ) : null} */}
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
                            height: 40,
                            width: 40,
                            borderRadius: 40,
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
                            height: 30,
                            width: 30,
                            borderRadius: 20,
                            justifyContent: "center",
                            alignItems: "center"
                          }}
                          onPress={() => {
                            this.AddSelectRooms(item, key);
                          }}
                        >
                          <Icon
                            style={{
                              fontSize: 14,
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
    );
  }
}

export default AddRoomDetails;
