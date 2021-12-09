import { StyleSheet, Dimensions } from "react-native";

const window = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        backgroundColor: 'white',
        borderRadius: 15,
        height: 100,
        justifyContent: "center",
        marginVertical: 10,
        overflow: "hidden",
        width: 100,
      },
      image: {
        height: "100%",
        width: "100%",
      },
      containerImage: {
        flexDirection: "row",
      },
      imageContainer: {
        marginRight: 10,
      },
});

export default styles;
