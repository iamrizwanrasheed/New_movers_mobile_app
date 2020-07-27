import React from "react";
import { FontAwesome5 } from "@expo/vector-icons";

import styles from "./stylesNatives";
import { ContentProfile, ContentImage, ContentNames, Name } from "./styles";

const TypeProfileComponent = ({ typeProfile, onClickTypeProfile }) => (
  <ContentProfile onPress={() => onClickTypeProfile(typeProfile.name)}>
    <ContentImage>
      <FontAwesome5
        name={typeProfile.icon}
        size={18}
        style={styles.colorIcon}
      />
    </ContentImage>
    <ContentNames>
      <Name>{typeProfile.name}</Name>
    </ContentNames>
    <ContentImage>
      <FontAwesome5
        name="caret-right"
        size={18}
        style={[styles.colorIcon, styles.iconLeftCaret]}
      />
    </ContentImage>
  </ContentProfile>
);

export default TypeProfileComponent;
