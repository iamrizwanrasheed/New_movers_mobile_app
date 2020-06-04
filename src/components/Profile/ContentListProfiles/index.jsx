/* eslint-disable react/no-array-index-key */
import React from "react";
import { ScrollView } from "react-native";

import ProfileItem from "./profileItem";

function ContentListProfiles({
  currentProfile,
  onClickProfile,
  profilesMovers,
  profileSelected,
  profilesStaff,
  profilesTruck,
  typeProfileSelected
}) {
  return (
    <ScrollView>
      {currentProfile.name !== profileSelected.name ? (
        <ProfileItem
          key={currentProfile.name}
          profile={currentProfile}
          onClickProfile={onClickProfile}
        />
      ) : null}

      {typeProfileSelected === "Movers" &&
        profilesMovers &&
        profilesMovers.map((profileMover, index) => (
          <ProfileItem
            key={`${profileMover.name}-${index}`}
            profile={profileMover}
            onClickProfile={onClickProfile}
          />
        ))}

      {typeProfileSelected === "Staff" &&
        profilesStaff &&
        profilesStaff.map((profileStaff, index) => (
          <ProfileItem
            key={`${profileStaff.name}-${index}`}
            profile={profileStaff}
            onClickProfile={onClickProfile}
          />
        ))}

      {typeProfileSelected === "Trucks" &&
        profilesTruck &&
        profilesTruck.map((profileTruck, index) => (
          <ProfileItem
            key={`${profileTruck.name}-${index}`}
            profile={profileTruck}
            onClickProfile={onClickProfile}
          />
        ))}
    </ScrollView>
  );
}

export default ContentListProfiles;
