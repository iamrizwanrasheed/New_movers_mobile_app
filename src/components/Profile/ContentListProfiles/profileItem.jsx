import React from "react";
import {
  ContentProfile,
  ContentImage,
  ContentNames,
  Image,
  Name,
  Role
} from "./styles";

const ProfileItem = ({ profile, onClickProfile }) => (
  <ContentProfile onPress={() => onClickProfile(profile)}>
    <ContentImage>
      <Image source={{ uri: profile.image }} />
    </ContentImage>
    <ContentNames>
      <Name>{profile.name}</Name>
      <Role>{profile.role}</Role>
    </ContentNames>
  </ContentProfile>
);

export default ProfileItem;
