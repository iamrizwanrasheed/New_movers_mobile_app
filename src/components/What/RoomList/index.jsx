import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import styles from "../stylesNative";
import DetailRoom from "../DetailRoom";
import { Badge } from "react-native-elements";
import BagQuantity from "./bagQuantity";

export default function RoomList({ ItemList, roomUpdateList,index }) {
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

  return (
    <TouchableOpacity onPress={modalOpen}>
      <DetailRoom
        visible={roomDetailModal}
        hide={HideModal}
        RoomDetailes={RoomDetailes}
        updateData={setRoomDetailes}
      />
      <View style={styles.item}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row"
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
                alignSelf: "flex-start",
                alignItems: "flex-end"
              }}
              badgeStyle={{ backgroundColor: "#e74c3c" }}
              value={Object.keys(images).length}
            />
          ) : null}
        </View>
        <View
          style={{ flex: 2, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={styles.title}>{RoomDetailes.room_icon_name} </Text>
          {RoomDetailes.note !== null && RoomDetailes.note !== "" ? (
            <Text numberOfLines={1} style={styles.titletext}>
              {RoomDetailes.note}
            </Text>
          ) : (
            <Text numberOfLines={1} style={styles.titletext}>
              Tap to add notes and photos
            </Text>
          )}
        </View>
        <View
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
        </View>
      </View>
    </TouchableOpacity>
  );
}
