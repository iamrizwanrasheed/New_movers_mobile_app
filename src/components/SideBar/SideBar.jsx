import React from "react";
import { ImageBackground, AsyncStorage } from "react-native";
import {
  Ionicons,
  FontAwesome,
  FontAwesome5,
  MaterialCommunityIcons
} from "@expo/vector-icons";
import { Container, Content, List, ListItem } from "native-base";

import { ContentDarkLogo, TextVersionApp, ContentList, Title } from "./styles";

const app = require("../../../app.json");
const DarkLogo = require("../../images/logo_dark.png");

const routes = [
  {
    route: "Moves",
    title: "Home",
    icon: "md-home",
    iconType: "Ionicons"
  },
  // {
  //   route: "Profile",
  //   title: "Profile",
  //   icon: "md-person",
  //   iconType: "Ionicons"
  // },
  {
    route: "Logout",
    title: "Logout",
    icon: "md-log-out",
    iconType: "Ionicons"
  }
];

export default function SideBar({ navigation }) {
  function logout() {
    // const { navigation } = this.props;
    try {
      AsyncStorage.clear();
      navigation.navigate("LoginCompany");
    } catch (err) {
      // console.log(err);
    }
  }

  // render() {
  //   const { navigation } = this.props;
  return (
    <Container>
      <Content>
        <ContentDarkLogo>
          <ImageBackground
            source={DarkLogo}
            style={{
              height: "100%"
            }}
          />
        </ContentDarkLogo>

        <ContentList>
          <List
            dataArray={routes}
            renderRow={data => (
              <ListItem
                button
                onPress={() =>
                  data.route === "Logout"
                    ? logout()
                    : navigation.navigate(data.route)
                }
              >
                {data.iconType === "Ionicons" && (
                  <Ionicons name={data.icon} size={20} color="gray" />
                )}

                {data.iconType === "MaterialCommunityIcons" && (
                  <MaterialCommunityIcons
                    name={data.icon}
                    size={20}
                    color="gray"
                  />
                )}

                {data.iconType === "FontAwesome" && (
                  <FontAwesome name={data.icon} size={18} color="gray" />
                )}

                {data.iconType === "FontAwesome5" && (
                  <FontAwesome5 name={data.icon} size={18} color="gray" />
                )}
                <Title>{data.title}</Title>
              </ListItem>
            )}
          />
        </ContentList>
        <TextVersionApp>{`Version ${app.expo.version}`}</TextVersionApp>
      </Content>
    </Container>
  );
}
// }

// import React from "react";
// import { ImageBackground, AsyncStorage } from "react-native";
// import {
//   Ionicons,
//   FontAwesome,
//   FontAwesome5,
//   MaterialCommunityIcons
// } from "@expo/vector-icons";
// import { Container, Content, List, ListItem } from "native-base";

// import { ContentDarkLogo, TextVersionApp, ContentList, Title } from "./styles";

// const app = require("../../../app.json");
// const DarkLogo = require("../../images/logo_dark.png");

// const routes = [
//   {
//     route: "Home",
//     title: "Home",
//     icon: "md-home",
//     iconType: "Ionicons"
//   },
//   {
//     route: "Logout",
//     title: "Logout",
//     icon: "md-log-out",
//     iconType: "Ionicons"
//   }
// ];

// export default class SideBar extends React.Component {
//   logout() {
//     const { navigation } = this.props;
//     try {
//       AsyncStorage.clear();
//       navigation.navigate("LoginCompany");
//     } catch (err) {
//       // console.log(err);
//     }
//   }

//   render() {
//     const { navigation } = this.props;
//     return (
//       <Container>
//         <Content>
//           <ContentDarkLogo>
//             <ImageBackground
//               source={DarkLogo}
//               style={{
//                 height: "100%"
//               }}
//             />
//           </ContentDarkLogo>

//           <ContentList>
//             <List
//               dataArray={routes}
//               renderRow={data => (
//                 <ListItem
//                   button
//                   onPress={() =>
//                     data.route === "Logout"
//                       ? this.logout()
//                       : navigation.navigate(data.route)
//                   }
//                 >
//                   {data.iconType === "Ionicons" && (
//                     <Ionicons name={data.icon} size={20} color="gray" />
//                   )}

//                   {data.iconType === "MaterialCommunityIcons" && (
//                     <MaterialCommunityIcons
//                       name={data.icon}
//                       size={20}
//                       color="gray"
//                     />
//                   )}

//                   {data.iconType === "FontAwesome" && (
//                     <FontAwesome name={data.icon} size={18} color="gray" />
//                   )}

//                   {data.iconType === "FontAwesome5" && (
//                     <FontAwesome5 name={data.icon} size={18} color="gray" />
//                   )}
//                   <Title>{data.title}</Title>
//                 </ListItem>
//               )}
//             />
//           </ContentList>
//           <TextVersionApp>{`Version ${app.expo.version}`}</TextVersionApp>
//         </Content>
//       </Container>
//     );
//   }
// }
