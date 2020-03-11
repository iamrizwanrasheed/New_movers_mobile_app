import React from "react";
import { Text } from "native-base";
import Perfil from "../../screens/Perfil";
// import { Container } from './styles';

function PerfilContainer() {
  return <Perfil />;
}

PerfilContainer.navigationOptions = () => ({
  headerTitle: () => <Text>User Name</Text>
});

export default PerfilContainer;
