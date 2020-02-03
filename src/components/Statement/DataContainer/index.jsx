import React from "react";

import styles from "./stylesNatives";

import {
  DataContainer,
  DataSubContainer,
  DataTopView,
  ContentShareTypeAndDate,
  TextShareType,
  TextDate,
  ContentBlocks,
  BlockSmall,
  Block,
  GreyText,
  DataBottomView,
  NoteText
} from "./styles";

export default function DataContainerComponent({ item }) {
  return (
    <DataContainer style={styles.dataContainer}>
      <DataSubContainer style={styles.dataSubContainer}>
        <DataTopView>
          <ContentShareTypeAndDate>
            {item.share_type === "To Company" ||
            item.share_type === "From Company" ||
            item.share_type === "Previous Balance" ? (
              <TextShareType numberOfLines={1}>
                {item.share_type || ""}
              </TextShareType>
            ) : (
              <TextShareType numberOfLines={1}>
                {item.move_contract_name.replace(/(<([^>]+)>)/gi, "") || ""}
              </TextShareType>
            )}

            <TextDate numberOfLines={1}>{item.date || ""}</TextDate>
          </ContentShareTypeAndDate>

          <ContentBlocks>
            <BlockSmall>
              <GreyText numberOfLines={1}>
                {(item.share && `$${item.share}`) || ""}
              </GreyText>
            </BlockSmall>
            <Block style={{ width: "27%" }}>
              <GreyText style={styles.textCenter} numberOfLines={1}>
                {(item.cash && `$${item.cash}`) || ""}
              </GreyText>
            </Block>

            <Block>
              <GreyText
                style={[styles.boldText, styles.textRight]}
                numberOfLines={1}
              >
                {(item.balance && `$${item.balance}`) || ""}
              </GreyText>
            </Block>
          </ContentBlocks>
        </DataTopView>
        {item.note && (
          <DataBottomView>
            <NoteText>{item.note || ""}</NoteText>
          </DataBottomView>
        )}
      </DataSubContainer>
    </DataContainer>
  );
}
