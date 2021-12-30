import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import styles from "../stylesNative";
import DetailRoom from "../DetailRoom";
import { Badge } from "react-native-elements";
import BagQuantity from "./bagQuantity";
import { AntDesign } from "@expo/vector-icons";

export default function RoomList({ ItemList, roomUpdateList, deleteRoom }) {
  const [RoomDetailes, setRoomDetailes] = useState({});
  const [roomDetailModal, setRoomDetailModal] = useState(false);
  const [images, setImages] = useState([]);
  let bagIcons = [];

  if (RoomDetailes.how_full === "lessly") {
    bagIcons = [1];
  }
  if (RoomDetailes.how_full === "lightly") {
    bagIcons = [1, 2];
  }
  if (RoomDetailes.how_full === "moderately") {
    bagIcons = [1, 2, 3];
  }

  const modalOpen = () => {
    setRoomDetailModal(true);
  };
  useEffect(() => {
    {
      setRoomDetailes(ItemList);
    }
  }, [ItemList]);
  useEffect(() => {setImages(ItemList.all_images)}, [ItemList]);

  const HideModal = (value = false) => {
    setRoomDetailModal(false);
    if (value == true) {
      console.log("updating room");
      roomUpdateList(RoomDetailes);
    }
  };

  const deleteRoooms=(item)=>{
    deleteRoom(item);
  } 

  return (
    <View>
      <TouchableOpacity
        style={{
          position: "absolute",
          zIndex: 1,
          alignSelf: "flex-end",
          padding: 10,
          top: -5,
          right: -5
        }}
        onPress={()=>deleteRoooms(RoomDetailes)}
      >
        <View style={{ borderRadius: 50, backgroundColor: "#444" }}>
          <AntDesign color="#EEE" name="closecircle" size={20} />
        </View>
      </TouchableOpacity>
      <DetailRoom
        visible={roomDetailModal}
        hide={HideModal}
        RoomDetailes={RoomDetailes}
        updateData={setRoomDetailes}
      />
      <TouchableOpacity style={styles.item} onPress={modalOpen}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
            paddingRight:2,
            paddingLeft:4
          }}
        >
          <Image
            style={{ width: 50, height: 50 }}
            source={{ uri: RoomDetailes.image }}
          />
          {Object.keys(images).length > 0 &&
          Object.keys(images).length !== undefined ? (
            <Badge
              containerStyle={{
                position: "absolute",
                zIndex: 1,
                alignSelf: "flex-end",
                padding: 10,
                top: -11,
                right: -2,
              }}
              badgeStyle={{ backgroundColor: "#e74c3c" }}
              value={Object.keys(images).length}
            />
           ) : null} 
        </View>
        <View
          style={{ flex: 3, justifyContent:"center" }}
        >
          <Text style={styles.title}>{RoomDetailes.room_icon_name} </Text>
          {RoomDetailes.note !== "null" 
          && RoomDetailes.note !== null 
          && RoomDetailes.note !== ""
          && RoomDetailes.note !== undefined
          && RoomDetailes.note !== "undefined" ? (
            <Text numberOfLines={1} style={styles.titletext}>
              {RoomDetailes.note}
            </Text>
          ) : (
            <Text numberOfLines={1} style={styles.titletext}>
              Tap to add notes and photos
            </Text>
          )}
        </View>
        {/* <View
          style={{
            flexDirection: "row-reverse",
            alignItems: "center",
            flex: 1
          }}
        >
          {RoomDetailes.how_full === "lessly" ? (
            <View
              style={{ flexDirection: "row-reverse", alignItems: "center" }}
            >
              {bagIcons.map(key => (
                <BagQuantity key={key} />
              ))}
            </View>
          ) : null}
          {RoomDetailes.how_full === "lightly" ? (
            <View
              style={{ flexDirection: "row-reverse", alignItems: "center" }}
            >
              {bagIcons.map((item, key) => (
                <BagQuantity key={key} />
              ))}
            </View>
          ) : null}
          {RoomDetailes.how_full === "moderately" ? (
            <View
              style={{ flexDirection: "row-reverse", alignItems: "center" }}
            >
              {bagIcons.map((item, key) => (
                <BagQuantity key={key} />
              ))}
            </View>
          ) : null}
        </View> */}
      </TouchableOpacity>
    </View>
  );
}
