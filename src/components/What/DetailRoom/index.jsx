import React, { useEffect, useRef, useState } from "react";
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
  Linking
} from "react-native";
import { FlashList } from "@shopify/flash-list";
import * as ImagePicker from "expo-image-picker";
import Modal from "react-native-modal";
import styles from "./styles";
import ImageInput from "./imageInput";
import WeightIcon from "./weightIcon";
import { MultiImagePicker } from "./Imagepicker";
import RBSheet from "react-native-raw-bottom-sheet";
import { RoomImages } from "../../../api";
import { Icon } from "react-native-elements";
import { deleteRoomImages, setRoomImages } from "../../../api";

function DetailRoom({ visible, hide, RoomDetailes, updateData }) {
  const [modal, setModal] = useState(false);
  const [textupdate, setTextUpdate] = useState(false);
  const [isvisible, setVisible] = useState(visible);
  const refRBSheet = React.useRef();
  const [images, setImages] = useState([]);
  const [newUploadingimages, setNewUploadingimages] = useState([]);
  const [icon, setIcon] = useState(["Light", "Average", "Full"]);
  const [roomData, setRoomData] = useState(RoomDetailes);
  const scrollView = useRef();
  const [loading, setloading] = useState(false);
  const [text, setText] = useState("");
  useEffect(() => {
    setVisible(visible);
  }, [visible]);
  const openActionSheet = () => {
    setVisible(pre => !pre);
    setTimeout(() => {
      setModal(true);
    }, 500);
  };
  const closeActionSheet = () => {
    // setModal(false);
    // setTimeout(() => {
    //   setVisible(pre => !pre);
    // }, 500);
  };
  const cancelModal = () => {
    closeActionSheet();
  };

  useEffect(() => {
    setRoomData(RoomDetailes), 
    setText(RoomDetailes.note),
    setImages(RoomDetailes?.all_images)
  }, [RoomDetailes]);
  useEffect(() => {
    if (textupdate == false) 
    setImages(RoomDetailes?.all_images);
  }, [RoomDetailes]);
  useEffect(() => {
    updateData(roomData);
  }, [roomData]);
  const handleRemove =async (uri) => {
    setloading(true);
    await deleteRoomImages(uri.id)
      .then(setImages(images.filter(imageUri => imageUri.id !== uri.id)) 
    )
      .catch(e => {
        console.log(e);
      });
      setloading(false);
  };

  const handlePress = async () => {
   const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1
   });
   if (!result.cancelled) {
    setNewUploadingimages([{ image_url: result.uri }]);
   }
   closeActionSheet();
  }
  const permissionImage=()=>{
    Alert.alert("Open Settings","You need to enable permission to access the camera and library", [
      { text: "Yes", onPress: () => Linking.openSettings() },
      { text: "No" },
    ]);
  }
  const requestPermissionLibrary = async () => {
      try {
        handlePress().catch(()=>permissionImage())
    } catch (error) {
      const { granted } = await ImagePicker.requestCameraPermissionsAsync();
      if (!granted) alert("You need to enable permission to access the library.");
    }
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.canAskAgain || permission.status === "denied") {
  permissionImage();
  } else {
  if (permission.status === "granted") {
    refRBSheet.current.open() 
  }
 }
};

  const getIconColor = i => {
    if (
      i == 0 &&
      (roomData.how_full === "lessly" ||
        roomData.how_full === "lightly" ||
        roomData.how_full === "moderately")
    ) {
      return "#4285F4";
    }
    if (
      i == 1 &&
      (roomData.how_full === "lightly" || roomData.how_full === "moderately")
    ) {
      return "#4285F4";
    }
    if (i == 2 && roomData.how_full === "moderately") {
      return "#4285F4";
    }
    return "#aaa";
  };

  const updateIcon = i => {
    switch (i) {
      case 0:
        setRoomData({ ...roomData, how_full: "lessly" });
        break;
      case 1:
        setRoomData({ ...roomData, how_full: "lightly" });
        break;
      case 2:
        setRoomData({ ...roomData, how_full: "moderately" });
        break;
    }
  };

  const onChangeText = text => {
    setText(text);
    setTextUpdate(true);
    setRoomData({ ...roomData, note: text });
  };
  const Done = () => {
    // setRoomData({ ...roomData, note: text });
    hide(true);
  };
  const FormImage = params => {
    newUploadingimages.forEach((item, index) => {
      params.append("move_record_room[avatar][]", {
        name: `move_record_room${index}.png`,
        type: "image/png",
        uri:
          Platform.OS !== "android"
            ? "file://" + item?.image_url
            : item?.image_url
      });
    });
  };
  const UploadImage = async () => {
    setloading(true);
    const formdata = new FormData();
    FormImage(formdata);
    formdata.append("move_room_id", roomData?.id);
    await RoomImages(formdata).then(res => {
      if (res?.status === "ok") {
        setImages([]);
        let data=res?.data[0]?.all_images;
        setImages(data);
      } else {
        setloading(false);
        Alert.alert("Image is Not Uploaded", "Plaese try again");
      }
    });
    setloading(false);
    setNewUploadingimages([]);
  };
  useEffect(() => {
    if (newUploadingimages.length > 0) UploadImage();
  }, [newUploadingimages]);
  return (
    <>
      <Modal 
      isVisible={isvisible} 
      style={styles.modal} 
      backdropColor="transparent"
      onBackdropPress={()=>hide(true)}
      onBackButtonPress={()=>hide(true)}>
          {/* <TouchableOpacity
            onPress={hide}
            style={{ zIndex: 1, alignSelf: "flex-end", top: "3.5%" }}
          >
            <Icon name={"close"} type={"material_community"} />
          </TouchableOpacity> */}
          <View style={styles.header}>
            <Image
              style={{ width: 48, height: 48 }}
              source={{ uri: roomData.image }}
            />
            <Text style={styles.titleModal}>{roomData.room_icon_name}</Text>
          </View>
          <View style={{ backgroundColor: "#fff", paddingLeft: 10 }}>
            {/* <Text style={styles.textList}>HOW FULL IS THIS ROOM?</Text>
            <View
              style={{ flexDirection: "row", justifyContent: "space-around" }}
            >
              {icon.map((key, i) => (
                <WeightIcon
                  key={key}
                  color={getIconColor(i)}
                  onPress={() => updateIcon(i)}
                />
              ))}
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
                paddingRight: 8,
                paddingBottom: 10
              }}
            >
              <Text style={styles.textList}>Light</Text>
              <Text style={styles.textList}>Average</Text>
              <Text style={styles.textList}>Full</Text>
            </View> */}

            <View>
              {/* <Text style={styles.textList}>WHAT'S IN THIS ROOM?</Text> */}
              <ScrollView showsVerticalScrollIndicator style={styles.inputView}>
                <TextInput
                  value={(text=="null"||text==null||text==undefined||text=="undefined")?"":text}
                  placeholder="What's in this room?"
                  placeholderTextColor={'#CCC'}
                  multiline={true}
                  style={{ color: "#444" }}
                  onChangeText={t => onChangeText(t)}
                />
              </ScrollView>
            </View>
          </View>

          <View
            style={{
              // flexDirection: "row",
              padding: 10,
              flex:2,
            }}
          >
            <ActivityIndicator size={"large"} 
              style={{                
                zIndex: 1,
                top: "50%",
                justifyContent: "center",
                alignSelf: "center",
                position:"absolute"}} 
              animating={loading} color={"#000000"} />
            <FlashList
             data={images}
             numColumns={3}
             keyExtractor={(item) => item.id}
             renderItem = {({ item }) =>(
                 <ImageInput
                 imageUri={item.image_url}
                 handleFilter={() => handleRemove(item)}
               />
             )}
           />
            {/* <ScrollView
              ref={scrollView}
              horizontal
              onContentSizeChange={() => scrollView.current.scrollToEnd()}
              style={{flexDirection:"row" }}
            >
              {images?.map(uri => (
                <ImageInput
                  imageUri={uri.image_url}
                  key={uri.id}
                  handleFilter={() => handleRemove(uri)}
                />
              ))}
            </ScrollView> */}
          </View>
          <View style={{height:0.3,backgroundColor:"#444"}}/>
          <View style={{height:8}}/>
          <View style={[styles.BtnView]}>
            <TouchableOpacity
              style={[
                {
                  backgroundColor: "#EEE",
                  borderRadius: 50,
                  width: 45,
                  alignItems: "center",
                  justifyContent: "center",
                  height: 45
                }
              ]}
              onPress={requestPermissionLibrary}
            >
              <Icon name={"camera"} type={"antdesign"} color={"#444"} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.Btn, { backgroundColor: "#EEE", marginLeft: -15 }]}
              onPress={pickImage}
            >
              <Text style={[styles.title, { color: "#444" }]}>Add Photos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.Btn} onPress={Done}>
              <Text style={[styles.title, { color: "#fff", width: 70 }]}>
                Done
              </Text>
            </TouchableOpacity>
          </View>
      </Modal>
      <Modal isVisible={modal} style={[styles.photoModal, { zIndex: 1 }]}>
        <TouchableOpacity style={styles.listItem} onPress={handlePress}>
          <Text style={[styles.list, { color: "#444444" }]}>camera</Text>
        </TouchableOpacity>
        <View style={{ height: 2 }} />
        <TouchableOpacity style={styles.listItem} onPress={pickImage}>
          <Text style={[styles.list, { color: "#444444" }]}>Gallery</Text>
        </TouchableOpacity>
        <View style={{ height: 2 }} />
        <TouchableOpacity style={styles.listItem} onPress={cancelModal}>
          <Text style={[styles.list, { color: "#bf0a30" }]}>Cancel</Text>
        </TouchableOpacity>
      </Modal>
      <RBSheet
        ref={refRBSheet}
        closeOnDragDown={true}
        height={600}
        closeOnPressMask={false}
        customStyles={{
          wrapper: {
            backgroundColor: "transparent"
          },
          draggableIcon: {
            backgroundColor: "#000"
          }
        }}
      >
        <MultiImagePicker
          onClose={refRBSheet?.current}
          closeActionSheet={closeActionSheet}
          setImages={multipleimages => {
            setNewUploadingimages(multipleimages);
          }}
        />
      </RBSheet>
    </>
  );
}

export default DetailRoom;
