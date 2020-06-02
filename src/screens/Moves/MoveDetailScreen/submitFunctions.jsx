import { AsyncStorage } from "react-native";
import { updateMoveDetails } from "../../../api";

async function submitWho(
  setLoadingfun,
  setCardTypefun,
  setShowSavefun,
  setStateDatafun,
  stateData,
  item
) {
  // setLoading(true);
  setCardTypefun("");
  setShowSavefun(false);
  setLoadingfun(true);
  // console.log(item);
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");

  const moveId = stateData.move.id;
  const whoId = item.id;
  // console.log(moveId);
  const dataRequest = [
    {
      fieldId: `clients[${whoId}][name]`,
      value: item.name
    },
    {
      fieldId: `clients[${whoId}][cell_phone]`,
      value: item.cell_phone
    },
    {
      fieldId: `clients[${whoId}][email]`,
      value: item.email
    },
    {
      fieldId: "move_record[who_note]",
      value: item.notes
    },
    {
      fieldId: "move_record[move_type_alert_id]",
      value: item.move_type_alert
    },
    {
      fieldId: "move_record[move_type_alert_importance]",
      value: item.move_type_alert_importance
    },
    {
      fieldId: "move_record[move_source_id]",
      value: item.source
    },
    {
      fieldId: "move_record[move_subsource_id]",
      value: item.Subsource
    }
  ];

  console.log(dataRequest, moveId, company, token);

  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );
  console.log(data, "HI");
  if (data.who) {
    setStateDatafun(data);
  }
  setLoadingfun(false);
}

async function submitReview(
  setLoadingfun,
  setCardTypefun,
  setShowSavefun,
  setStateDatafun,
  stateData,
  item
) {
  // setLoading(true);
  // setCardType("");
  // setShowSave(false);
  setCardTypefun("");
  setShowSavefun(false);
  setLoadingfun(true);
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");

  const moveId = stateData.move.id;

  // console.log(item, "test");

  const dataRequest = [
    {
      fieldId: "move_record[review_rating]",
      value: item.review_rating
    },
    {
      fieldId: "move_record[review_status]",
      value: item.review_status
    },
    {
      fieldId: "move_record[review_link]",
      value: item.review_link
    },
    {
      fieldId: "move_record[review_text]",
      value: item.review_text
    },
    {
      fieldId: "move_record[review_response]",
      value: item.review_response
    }
  ];

  console.log(dataRequest);
  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );
  setLoadingfun(false);
  console.log(data, "HI");
  setStateDatafun(data);
  // stateData.what=responseJson.data.what;
  // setStateData(stateData)
}

async function submitWhat(
  setLoadingfun,
  setCardTypefun,
  setShowSavefun,
  setStateDatafun,
  stateData,
  item
) {
  setLoadingfun(true);
  setCardTypefun("");
  setShowSavefun(false);

  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  const moveId = stateData.move.id;

  // console.log(item.special_cargo);
  const dataRequest = [];
  item.special_cargo.forEach(element => {
    dataRequest.push({
      fieldId: "move_record[special_cargo]",
      value: element.value
    });
  });

  dataRequest.push(
    {
      fieldId: "move_record[cargo_descriptor]",
      value: item.descriptor
    },
    {
      fieldId: "move_record[cargo_weight]",
      value: item.cargo_weight
    },
    {
      fieldId: "move_record[cargo_cubic]",
      value: item.cargo_cubic
    },
    {
      fieldId: "move_record[cargo_type_id]",
      value: Number(item.cargo_type)
    },
    {
      fieldId: "move_record[what_note]",
      value: item.cargo_note
    },
    {
      fieldId: "move_record[cargo_alert_id]",
      value: item.cargo_alert_id
    },
    {
      fieldId: "move_record[cargo_alert_importance]",
      value: item.cargo_alert_importance
    }
  );

  // console.log(dataRequest);
  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );

  if (data) {
    // console.log(data, "HI");
    setStateDatafun(data);
  }

  // setLoading(false);
}

async function submitWhen(
  setLoadingfun,
  setCardTypefun,
  setShowSavefun,
  setStateDatafun,
  stateData,
  item
) {
  setLoadingfun(true);
  setCardTypefun("");
  setShowSavefun(false);
  console.log( setLoadingfun,
    setCardTypefun,
    setShowSavefun,
    setStateDatafun,
    stateData,
    item,'test fiction');
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  const moveId = stateData.move.id;
  const whenId = item.details.id;
  // console.log(moveId);

  const dataRequest = [
    {
      fieldId: `move_record_date[${whenId}][move_date]`,
      value: item.details.move_date
    },
    {
      fieldId: `move_record_date[${whenId}][move_time]`,
      value: item.time
    },
    {
      fieldId: `move_record_date[${whenId}][time_range]`,
      value: item.details.time_range
    },
    {
      fieldId: "move_record[when_note]",
      value: item.note
    },
    {
      fieldId: `move_record_date[${whenId}][time_alert_id]`,
      value: item.details.time_alert_id
    },
    {
      fieldId: `move_record_date[${whenId}][time_alert_importance]`,
      value: item.details.time_alert_importance
    },
    {
      fieldId: "move_record[vacancy_time]",
      value: item.start_location.vacancy_time
    },
    {
      fieldId: "move_record[vacancy_elevator_start]",
      value: item.start_location.vacancy_elevator_start
    },
    {
      fieldId: "move_record[vacancy_elevator_stop]",
      value: item.start_location.vacancy_elevator_stop
    },
    {
      fieldId: "move_record[possession_time]",
      value: item.stop_location.possession_time
    },
    {
      fieldId: "move_record[possession_elevator_start]",
      value: item.stop_location.possession_elevator_start
    },
    {
      fieldId: "move_record[possession_elevator_stop]",
      value: item.stop_location.possession_elevator_stop
    }
  ];

  // console.log(dataRequest);
  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );
  if (data) {
    // console.log(data, "HI");
    setStateDatafun(data);
  }
  setLoadingfun(false);
}

async function submitHow(
  setLoadingfun,
  setCardTypefun,
  setShowSavefun,
  setStateDatafun,
  stateData,
  item
) {
  setLoadingfun(true);
  setCardTypefun("");
  setShowSavefun(false);
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");

  const moveId = stateData.move.id;
  const howId = item.truck.id;
  // console.log(moveId);
  const dataRequest = [
    {
      fieldId: "move_record[how_note]",
      value: item.equipment_note
    },
    {
      fieldId: `move_record_truck[${howId}][equipment_alert_id]`,
      value: item.truck.equipment_alert_id
    },
    {
      fieldId: `move_record_origin[${stateData.where.location_from[0].id}][calendar_truck_group_id]`,
      value: item.truck.group
    },
    {
      fieldId: `move_record_truck[${howId}][equipment_alert_importance]`,
      value: item.truck.equipment_alert_importance
    },
    {
      fieldId: `move_record_truck[${howId}][number_man_id]`,
      value: item.truck.number_man_id
    }
  ];

  console.log(dataRequest,'/test');
  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );
  if (data) {
    console.log(data,'/test');
    setStateDatafun(data);
  }
  setLoadingfun(false);
}

async function submitWhere(
  setLoadingfun,
  setCardTypefun,
  setShowSavefun,
  setStateDatafun,
  stateData,
  item
) {
  console.log( setLoadingfun,
    setCardTypefun,
    setShowSavefun,
    setStateDatafun,
    stateData,
    item,'test fiction');
  setLoadingfun(true);
  setCardTypefun("");
  setShowSavefun(false);
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  // console.log(item, "text");

  const moveId = stateData.move.id;

  const dataRequest = [];
  item.location_from.forEach(element => {
    dataRequest.push(
      {
        fieldId: `move_record_origin[${element.id}][start_address]`,
        value: element.start_address
      },
      {
        fieldId: `move_record_origin[${element.id}][city]`,
        value: element.city
      }
    );
  });

  item.location_to.forEach(element => {
    dataRequest.push(
      {
        fieldId: `move_record_origin[${element.id}][stop_address]`,
        value: element.stop_address
      },
      {
        fieldId: `move_record_origin[${element.id}][city]`,
        value: element.city
      }
    );
  });
  dataRequest.push({
    fieldId: "move_record[where_note]",
    value: item.location_notes
  });
  dataRequest.push({
    fieldId: `move_record_origin[${item.location_from[0].id}][access_alert_id]`,
    value: item.location_from[0].access_alert_id
  });
  dataRequest.push({
    fieldId: `move_record_origin[${item.location_from[0].id}][access_alert_importance]`,
    value: item.location_from[0].access_alert_importance
  });

  console.log(dataRequest,'test');
  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );
  if (data) {
    console.log(data);
    setStateDatafun(data);
  }
  setLoadingfun(false);
}

async function updateRooms(
  setLoadingfun,
  setCardTypefun,
  setShowSavefun,
  setStateDatafun,
  stateData,
  items,
  whatRoomsDeatils
) {
  setLoadingfun(true);
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  const moveId = stateData.move.id;
  const dataRequest = [];

  // console.log(items);
  items.forEach((element, index) => {
    if (element.count > 0 && element.alreadySelected === false) {
      dataRequest.push(
        {
          fieldId: `move_record_room[new_${index + 1}][room_id]`,
          value: element.id
        },
        {
          fieldId: `move_record_room[new_${index + 1}][quantity]`,
          value: element.count
        }
      );
    } else if (element.count > 0 && element.alreadySelected === true) {
      dataRequest.push(
        {
          fieldId: `move_record_room[${element.selectedId}][room_id]`,
          value: element.id
        },
        {
          fieldId: `move_record_room[${element.selectedId}][quantity]`,
          value: element.count
        }
      );
    }
  });

  // console.log(moveId);
  //  const data=[{
  //   fieldId: "move_record_room[new_1][room_id]",
  //   value: 4
  //  },
  //  {
  //   fieldId: "move_record_room[new_1][quantity]",
  //   value : 1
  //  }]

  // console.log(dataRequest);
  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );
  if (data) {
    // console.log(data, "HI");
    whatRoomsDeatils();
  }
  setLoadingfun(false);
}

async function submitLoadingDetails(setLoadingfun, stateData, item,setStateDatafun) {
  console.log('enter')
  setLoadingfun(true);
  const token = await AsyncStorage.getItem("access_token");
  const company = await AsyncStorage.getItem("company");
  const moveId = stateData.move.id;
  const { id } = item;
  console.log(item ,'tester',id);

  const dataRequest = [
    {
      fieldId: `move_record_origin[${id}][building_type]`,
      value: item.building_type
    },
    {
      fieldId: `move_record_origin[${id}][floor_level]`,
      value: item.floor_level
    },
    {
      fieldId: `move_record_origin[${id}][parking]`,
      value: item.parking
    },
    {
      fieldId: `move_record_origin[${id}]access_code`,
      value: item.access_code
    },
    {
      fieldId: `move_record_origin[${id}]stairs_inside`,
      value: item.stairs_inside
    },
    {
      fieldId: `move_record_origin[${id}]stairs_outside`,
      value: item.stairs_outside
    },
    {
      fieldId: `move_record_origin[${id}][wheelchair_access]`,
      value: item.wheelchair_access
    },
    {
      fieldId: `move_record_origin[${id}]paces_inside`,
      value: item.paces_inside
    },
    {
      fieldId: `move_record_origin[${id}]paces_outside`,
      value: item.paces_outside
    },
    {
      fieldId: `move_record_origin[${id}][elevator]`,
      value: item.elevator
    },
    {
      fieldId: `move_record_origin[${id}][loading_detail]`,
      value: item.loading_detail
    }
  ];

  // console.log(dataRequest);
  const { data } = await updateMoveDetails(
    token,
    company,
    moveId,
    dataRequest,
    []
  );

  if (data) {
    console.log(data, "HI");
    setStateDatafun(data);
  }
  setLoadingfun(false);
}

function showCardExpand(
  card,
  setShowContentHow,
  setShowContentWhat,
  setShowContentWhen,
  setShowContentWhere,
  setShowContentWho,
  setShowContentMoney,
  setShowContentReview,
  //
  setShowExpandHow,
  setShowExpandMoney,
  setShowExpandWhat,
  setShowExpandWhen,
  setShowExpandWhere,
  setShowExpandWho,
  setShowExpandReview,
  //
  showExpandHow,
  showExpandMoney,
  showExpandWhat,
  showExpandWhen,
  showExpandWhere,
  showExpandWho,
  showExpandReview
) {
  setShowContentHow("");
  setShowContentWhat("");
  setShowContentWhen("");
  setShowContentWhere("");
  setShowContentWho("");
  setShowContentMoney("");
  setShowContentReview("");

  if (card === "who") {
    setShowExpandWho(!showExpandWho);
    setShowContentWho("who");
    if (showExpandWhat === false) {
      setShowContentWhat("what");
      setShowExpandWhat(true);
    }
    if (showExpandWhere === false) {
      setShowContentWhere("where");
      setShowExpandWhere(true);
    }
    if (showExpandWhen === false) {
      setShowContentWhen("when");
      setShowExpandWhen(true);
    }
    if (showExpandHow === false) {
      setShowContentHow("how");
      setShowExpandHow(true);
    }
    if (showExpandMoney === false) {
      setShowContentMoney("money");
      setShowExpandMoney(true);
    }
    if (showExpandReview === false) {
      setShowContentReview("review");
      setShowExpandReview(true);
    }
  }

  if (card === "what") {
    setShowExpandWhat(!showExpandWhat);
    setShowContentWhat("what");
    if (showExpandWho === false) {
      setShowContentWho("who");
      setShowExpandWho(true);
    }

    if (showExpandWhere === false) {
      setShowContentWhere("where");
      setShowExpandWhere(true);
    }

    if (showExpandWhen === false) {
      setShowContentWhen("when");
      setShowExpandWhen(true);
    }

    if (showExpandHow === false) {
      setShowContentHow("how");
      setShowExpandHow(true);
    }

    if (showExpandMoney === false) {
      setShowContentMoney("money");
      setShowExpandMoney(true);
    }

    if (showExpandReview === false) {
      setShowContentReview("review");
      setShowExpandReview(true);
    }
  }

  if (card === "where") {
    setShowExpandWhere(!showExpandWhere);
    setShowContentWhere("where");
    if (showExpandWho === false) {
      setShowContentWho("who");
      setShowExpandWho(true);
    }

    if (showExpandWhat === false) {
      setShowContentWhat("what");
      setShowExpandWhat(true);
    }

    if (showExpandWhen === false) {
      setShowContentWhen("when");
      setShowExpandWhen(true);
    }

    if (showExpandHow === false) {
      setShowContentHow("how");
      setShowExpandHow(true);
    }

    if (showExpandMoney === false) {
      setShowContentMoney("money");
      setShowExpandMoney(true);
    }

    if (showExpandReview === false) {
      setShowContentReview("review");
      setShowExpandReview(true);
    }
  }

  if (card === "when") {
    setShowExpandWhen(!showExpandWhen);
    setShowContentWhen("when");
    if (showExpandWho === false) {
      setShowContentWho("who");
      setShowExpandWho(true);
    }

    if (showExpandWhat === false) {
      setShowContentWhat("what");
      setShowExpandWhat(true);
    }

    if (showExpandWhere === false) {
      setShowContentWhere("where");
      setShowExpandWhere(true);
    }

    if (showExpandHow === false) {
      setShowContentHow("how");
      setShowExpandHow(true);
    }

    if (showExpandMoney === false) {
      setShowContentMoney("money");
      setShowExpandMoney(true);
    }

    if (showExpandReview === false) {
      setShowContentReview("review");
      setShowExpandReview(true);
    }
  }

  if (card === "how") {
    setShowExpandHow(!showExpandHow);
    setShowContentHow("how");
    if (showExpandWho === false) {
      setShowContentWho("who");
      setShowExpandWho(true);
    }

    if (showExpandWhat === false) {
      setShowContentWhat("what");
      setShowExpandWhat(true);
    }

    if (showExpandWhere === false) {
      setShowContentWhere("where");
      setShowExpandWhere(true);
    }

    if (showExpandWhen === false) {
      setShowContentWhen("when");
      setShowExpandWhen(true);
    }

    if (showExpandMoney === false) {
      setShowContentMoney("money");
      setShowExpandMoney(true);
    }

    if (showExpandReview === false) {
      setShowContentReview("review");
      setShowExpandReview(true);
    }
  }

  if (card === "money") {
    setShowExpandMoney(!showExpandMoney);
    setShowContentMoney("money");
    if (showExpandWho === false) {
      setShowContentWho("who");
      setShowExpandWho(true);
    }

    if (showExpandWhat === false) {
      setShowContentWhat("what");
      setShowExpandWhat(true);
    }

    if (showExpandWhere === false) {
      setShowContentWhere("where");
      setShowExpandWhere(true);
    }

    if (showExpandHow === false) {
      setShowContentHow("how");
      setShowExpandHow(true);
    }

    if (showExpandWhen === false) {
      setShowContentWhen("when");
      setShowExpandWhen(true);
    }

    if (showExpandReview === false) {
      setShowContentReview("review");
      setShowExpandReview(true);
    }
  }

  if (card === "review") {
    setShowExpandReview(!showExpandReview);
    setShowContentReview("review");
    if (showExpandWho === false) {
      setShowContentWho("who");
      setShowExpandWho(true);
    }

    if (showExpandWhat === false) {
      setShowContentWhat("what");
      setShowExpandWhat(true);
    }

    if (showExpandWhere === false) {
      setShowContentWhere("where");
      setShowExpandWhere(true);
    }

    if (showExpandHow === false) {
      setShowContentHow("how");
      setShowExpandHow(true);
    }

    if (showExpandMoney === false) {
      setShowContentMoney("money");
      setShowExpandMoney(true);
    }

    if (showExpandWhen === false) {
      setShowContentWhen("when");
      setShowExpandWhen(true);
    }
  }
}

function clearData(
  card,
  setShowContentHow,
  setShowContentReview,
  setShowContentMoney,
  setShowContentWhat,
  setShowContentWhen,
  setShowContentWhere,
  setShowContentWho
) {
  if (card === "who") setShowContentWho("");
  if (card === "what") setShowContentWhat("");
  if (card === "where") setShowContentWhere("");
  if (card === "when") setShowContentWhen("");
  if (card === "how") setShowContentHow("");
  if (card === "money") setShowContentMoney("");
  if (card === "review") setShowContentReview("");
}
function onSend(messages = []) {
  console.log(messages);
  // this.setState(previousState => ({
  //   // messages: GiftedChat.append(previousState.messages, [{ ...messages[0], sent: true, image: 'https://i.ytimg.com/vi/EK_glgkT42g/hqdefault.jpg' }]),
  //   messages: GiftedChat.append(previousState.messages, messages)
  // }));
  // setMessage(GiftedChat.append(messages))
}

export {
  clearData,
  onSend,
  showCardExpand,
  submitWho,
  submitReview,
  submitWhat,
  submitWhen,
  submitHow,
  submitWhere,
  submitLoadingDetails,
  updateRooms
};
