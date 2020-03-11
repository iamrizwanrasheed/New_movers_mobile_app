import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Text, View, Button } from "native-base";
import Perfil from "../../screens/Perfil";
// import { Container } from './styles';

function PerfilContainer() {
  return <Perfil />;
}

PerfilContainer.navigationOptions = ({ navigation }) => ({
  headerTitle: () => <Text style={{ color: "gray" }}>User Name</Text>,
  headerLeft: () => (
    <View>
      <Button transparent onPress={() => navigation.navigate("Moves")}>
        <Text style={{ color: "white", fontSize: 20 }}>
          <Ionicons name="ios-arrow-round-back" size={30} color="gray" />
        </Text>
      </Button>
    </View>
  )
});

export default PerfilContainer;
