import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  View,
  Dimensions,
  TouchableOpacity,
  Text,
  Platform,
  Modal,
  Picker
} from "react-native";
import { Item } from "native-base"; // Picker
import moment from "moment";
import { useSelector } from "react-redux";
import DatePicker from "@react-native-community/datetimepicker";

import Event from "../Event";

import styles, { CONTENT_OFFSET } from "./stylesNative";
import {
  ContentModal,
  ChildModal,
  ForCloseModal,
  ContentButtonsOptions,
  ButtonOk,
  TextOk
} from "./styles";

const { width: screenWidth } = Dimensions.get("window");
const TIME_LABELS_COUNT = 48;
const MINUTES_IN_HOUR = 60;
const MINUTES_IN_DAY = MINUTES_IN_HOUR * 24;
const ROW_HEIGHT = 40;
const CONTENT_HEIGHT = ROW_HEIGHT * TIME_LABELS_COUNT;
const TIME_LABEL_WIDTH = 20;
const EVENTS_CONTAINER_WIDTH = screenWidth - TIME_LABEL_WIDTH - 35;

const hours = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

const Events = ({
  times,
  selectedDate,
  numberOfDays,
  onEventPress,
  events,
  columns
}) => {
  const { showMoverTimeAvailable } = useSelector(state => state.openMonthView);
  const [showModal, setShowModal] = useState(false);
  const [fakeOccupation, setFakeOccupation] = useState([]);
  const [startOccupation, setStartOccupation] = useState("00:00");
  const [stopOccupation, setStopOccupation] = useState("00:00");
  const [availableType, setAvailableType] = useState("Available");

  function onEventPressLocal(event) {
    if (onEventPress) {
      onEventPress(event);
    }
  }

  function getEventItemWidth() {
    return EVENTS_CONTAINER_WIDTH / numberOfDays;
  }

  function getEventsByNumberOfDays(sortedEvents) {
    // total stores events in each day of numberOfDays
    // example: [[event1, event2], [event3, event4], [event5]], each child array
    // is events for specific day in range
    const total = [];
    let initial = 0;
    if (numberOfDays === 7) {
      initial = 1;
      initial -= moment().isoWeekday();
    }
    for (let i = initial; i < numberOfDays + initial; i += 1) {
      // current date in numberOfDays, calculated from selected date
      const currenDate = moment(selectedDate).add(i, "d");

      // filter sortedEvents that have startDate/endDate in current date
      let filteredEvents = sortedEvents.filter(
        item =>
          currenDate.isSame(item.startDate, "day") ||
          currenDate.isSame(item.endDate, "day")
      );

      filteredEvents = filteredEvents.map(item => {
        let { startDate } = item;
        // if endDate is in next day, set starDate to begin time of current date (00:00)
        if (!currenDate.isSame(startDate, "day")) {
          startDate = currenDate.startOf("day").toDate();
        }
        return {
          ...item,
          startDate
        };
      });
      total.push(filteredEvents);
    }
    return total;
  }

  function getStyleForEvent(item) {
    const startHours = moment(item.startDate).hours();
    const startMinutes = moment(item.startDate).minutes();
    const totalStartMinutes = startHours * MINUTES_IN_HOUR + startMinutes;
    const topOffset =
      (totalStartMinutes * CONTENT_HEIGHT) / MINUTES_IN_DAY - 560;
    const height =
      (moment(item.endDate).diff(item.startDate, "minutes") * CONTENT_HEIGHT) /
      MINUTES_IN_DAY;
    const width = getEventItemWidth();

    return {
      top: topOffset + CONTENT_OFFSET,
      left: 0,
      height,
      width
    };
  }

  function getEventsWithPosition(totalEvents) {
    const itemWidth = getEventItemWidth();
    return totalEvents.map(totalEventsChildren => {
      // get position and width for each event
      const eventsWithStyle = totalEventsChildren.reduce(
        (eventsAcc, event, i) => {
          let numberOfDuplicate = 1;
          const style = getStyleForEvent(event);
          // check if previous events have the same position or not,
          // start from 0 to current index of event item
          for (let j = 0; j < i; j += 1) {
            const previousEvent = eventsAcc[j];
            // if left and top of previous event collides with current item,
            // move current item to the right and update new width for both
            const foundDuplicate =
              previousEvent.style.left === style.left &&
              previousEvent.style.top + previousEvent.style.height >= style.top;
            if (foundDuplicate) {
              numberOfDuplicate += 1;
              style.left = 5 + itemWidth / numberOfDuplicate;
              style.width = itemWidth / numberOfDuplicate;
              previousEvent.style.width = itemWidth / numberOfDuplicate;
            }
          }
          eventsAcc.push({
            data: event,
            style
          });
          return eventsAcc;
        },
        []
      );
      return eventsWithStyle;
    });
  }

  function sortEventByDates() {
    const sortedEvents = events
      .slice(0)
      .sort((a, b) => moment(a.startDate).diff(b.startDate, "minutes"));
    return sortedEvents;
  }

  function closeModal() {
    setShowModal(false);
  }

  // function changeData(date) {
  //   const hourGet = date.getHours();
  //   if (hourGet >= stopOccupation) {
  //     setStartOccupation(stopOccupation);
  //     setStopOccupation(hourGet);
  //   } else {
  //     setStartOccupation(hourGet);
  //   }
  // }

  // function datePikerFun() {
  //   if (Platform.OS === "ios") {
  //     return (
  //       <Modal visible={showModal} animationType="fade" transparent>
  //         <ContentModal>
  //           <ForCloseModal onPress={closeModal}>
  //             <View />
  //           </ForCloseModal>
  //           <ChildModal>
  //             <DatePicker
  //               style={{ width: 250 }}
  //               value={new Date()}
  //               mode="time"
  //               is24Hour
  //               minimumDate={new Date(2016, 4, 0)}
  //               confirmBtnText="Confirm"
  //               cancelBtnText="Cancel"
  //               onChange={(event, date) => {
  //                 changeData(date);
  //                 closeModal();
  //               }}
  //               datePickerModeAndroid="default"
  //             />

  //             <ContentButtonsOptions>
  //               <ButtonOk
  //                 style={
  //                   Platform.OS === "ios"
  //                     ? {
  //                         shadowOpacity: 0.3,
  //                         shadowRadius: 3,
  //                         shadowOffset: {
  //                           height: 0,
  //                           width: 0
  //                         }
  //                       }
  //                     : { elevation: 5 }
  //                 }
  //                 onPress={() => closeModal()}
  //               >
  //                 <TextOk>Close</TextOk>
  //               </ButtonOk>
  //             </ContentButtonsOptions>
  //           </ChildModal>
  //         </ContentModal>
  //       </Modal>
  //     );
  //   }

  //   return (
  //     <DatePicker
  //       style={{ width: 136 }}
  //       value={new Date()}
  //       mode="time"
  //       is24Hour
  //       minimumDate={new Date(2016, 4, 0)}
  //       confirmBtnText="Confirm"
  //       cancelBtnText="Cancel"
  //       onChange={(event, date) => {
  //         changeData(date);
  //         closeModal();
  //       }}
  //       datePickerModeAndroid="default"
  //     />
  //   );
  // }

  const sortedEvents = sortEventByDates();

  let totalEvents = getEventsByNumberOfDays(sortedEvents);

  totalEvents = getEventsWithPosition(totalEvents);

  return (
    <View style={styles.container}>
      {/* {console.log(totalEvents)} */}
      {/* {console.log(times)} */}

      <View style={styles.events}>
        {totalEvents.map((eventsInSection, sectionIndex) => (
          <View
            key={`total-events${sectionIndex * Math.random()}`}
            style={styles.event}
          />
        ))}
      </View>

      {times.map((time, indexTime) => {
        const hourString = time === "" ? times[indexTime - 1] : time;
        let [hour] = hourString.split(":");
        hour = time === "" ? parseInt(hour) + 0.5 : parseInt(hour);

        let [startOccupationCompare] = startOccupation.split(":");
        let [stopOccupationCompare] = stopOccupation.split(":");
        startOccupationCompare = parseInt(startOccupationCompare);

        stopOccupationCompare = parseInt(stopOccupationCompare);

        return (
          <View
            key={`time-event${time}${Math.random()}`}
            style={styles.timeRow}
          >
            <View style={styles.timeLabelLine} />

            <View style={styles.events}>
              {totalEvents.map((eventsInSection, sectionIndex) => (
                <View
                  key={`total-events${sectionIndex * Math.random()}`}
                  style={styles.event}
                >
                  <TouchableOpacity
                    style={
                      showMoverTimeAvailable
                        ? [
                            styles.event,
                            {
                              backgroundColor: "rgba(66,133,244,0.5)",
                              borderTopLeftRadius: indexTime === 0 ? 10 : 0,
                              borderTopRightRadius: indexTime === 0 ? 10 : 0,
                              borderBottomLeftRadius:
                                indexTime === times.length - 1 ? 10 : 0,
                              borderBottomRightRadius:
                                indexTime === times.length - 1 ? 10 : 0
                            }
                          ]
                        : styles.event
                    }
                    onPress={() => setShowModal(true)}
                  >
                    <View>
                      {eventsInSection.map((item, indexSection) => {
                        // console.log(columns[indexSection]);
                        const start = new Date(item.data.startDate).getHours();
                        const stop = new Date(item.data.endDate).getHours();

                        if (stop >= hour && hour >= start) {
                          return (
                            <TouchableOpacity
                              key={`${Math.random()}`}
                              onPress={() => onEventPressLocal(item.data)}
                              style={{
                                width: "100%",
                                height: "100%",
                                backgroundColor: item.data.color,
                                flexWrap: "nowrap",
                                borderTopLeftRadius:
                                  start === hour ||
                                  startOccupationCompare === hour
                                    ? 10
                                    : 0,
                                borderTopRightRadius:
                                  start === hour ||
                                  startOccupationCompare === hour
                                    ? 10
                                    : 0,
                                borderBottomLeftRadius:
                                  stop === hour ||
                                  stopOccupationCompare === hour
                                    ? 10
                                    : 0,
                                borderBottomRightRadius:
                                  stop === hour ||
                                  stopOccupationCompare === hour
                                    ? 10
                                    : 0
                              }}
                            >
                              {hour === start ? (
                                <Text
                                  style={{
                                    color: "#fff",
                                    marginLeft: 5,
                                    fontSize: 13
                                  }}
                                >
                                  {item.data.description}
                                </Text>
                              ) : null}
                            </TouchableOpacity>
                          );
                        }

                        if (
                          hour >= startOccupationCompare &&
                          stopOccupationCompare >= hour
                        ) {
                          return (
                            <TouchableOpacity
                              key={`${Math.random()}`}
                              // onPress={() => onEventPressLocal(item.data)}
                              style={{
                                width: "100%",
                                height: "100%",
                                backgroundColor:
                                  availableType === "Available"
                                    ? "#2E8B57"
                                    : "#DC143C",

                                flexWrap: "nowrap",
                                borderTopLeftRadius:
                                  start === hour ||
                                  startOccupationCompare === hour
                                    ? 10
                                    : 0,
                                borderTopRightRadius:
                                  start === hour ||
                                  startOccupationCompare === hour
                                    ? 10
                                    : 0,
                                borderBottomLeftRadius:
                                  stop === hour ||
                                  stopOccupationCompare === hour
                                    ? 10
                                    : 0,
                                borderBottomRightRadius:
                                  stop === hour ||
                                  stopOccupationCompare === hour
                                    ? 10
                                    : 0
                              }}
                            >
                              {hour === start ? (
                                <Text
                                  style={{
                                    color: "#fff",
                                    marginLeft: 5,
                                    fontSize: 13
                                  }}
                                >
                                  {item.data.description}
                                </Text>
                              ) : null}
                            </TouchableOpacity>
                          );
                        }

                        return null;
                      })}
                    </View>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        );
      })}
      {/* {showModal && datePikerFun()} */}

      <Modal visible={showModal} animationType="fade" transparent>
        <ContentModal>
          <ForCloseModal onPress={closeModal}>
            <View />
          </ForCloseModal>
          <ChildModal>
            <View style={styles.containerModal}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text style={styles.label}>TYPE</Text>
                <View style={styles.contentInput}>
                  <Picker
                    mode="dropdown"
                    style={styles.input}
                    selectedValue={availableType}
                    onValueChange={value => setAvailableType(value)}
                  >
                    <Item label="Available" value="Available" />
                    <Item label="Unavailable" value="Unavailable" />
                  </Picker>
                </View>
              </View>
            </View>

            <View style={styles.containerModal}>
              <View style={{ flex: 1, marginRight: 6 }}>
                <Text style={styles.label}>Start</Text>
                <View style={styles.contentInput}>
                  <Picker
                    mode="dialog"
                    style={styles.input}
                    itemStyle={{ height: 50 }}
                    selectedValue={startOccupation}
                    onValueChange={value => setStartOccupation(value)}
                  >
                    {hours.map(item => (
                      <Picker.Item
                        key={`${item}-start`}
                        label={`${item <= 9 ? `0${item}` : item}:00`}
                        value={`${item <= 9 ? `0${item}` : item}:00`}
                      />
                    ))}
                  </Picker>
                </View>
              </View>

              <View style={{ flex: 1, marginRight: 6 }}>
                <Text style={styles.label}>Stop</Text>
                <View style={styles.contentInput}>
                  <Picker
                    mode="dialog"
                    style={styles.input}
                    itemStyle={{ height: 50 }}
                    selectedValue={stopOccupation}
                    onValueChange={value => setStopOccupation(value)}
                  >
                    {hours.map(item => (
                      <Picker.Item
                        key={`${item}-stop`}
                        label={`${item <= 9 ? `0${item}` : item}:00`}
                        value={`${item <= 9 ? `0${item}` : item}:00`}
                      />
                    ))}
                  </Picker>
                </View>
              </View>
            </View>
          </ChildModal>
        </ContentModal>
      </Modal>

      {/** old */}

      {/* {times.map(time => (
        <View key={`time-event${time}${Math.random()}`} style={styles.timeRow}>
          <View style={styles.timeLabelLine} />
        </View>
      ))}

      <View style={styles.events}>
        {totalEvents.map((eventsInSection, sectionIndex) => (
          <View
            key={`total-events${sectionIndex * Math.random()}`}
            style={styles.event}
          >
            <TouchableOpacity
              style={
                showMoverTimeAvailable
                  ? [
                      styles.event,
                      {
                        backgroundColor: "rgba(66,133,244,0.5)",
                        borderRadius: 10,
                        marginTop: 17
                      }
                    ]
                  : styles.event
              }
              onPress={() => {
                console.log("does not work");
              }}
            >
              <View>
                {eventsInSection.map(item => (
                  <Event
                    key={item.data.id}
                    event={item.data}
                    style={item.style}
                    onPress={onEventPressLocal}
                  />
                ))}
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </View> */}
    </View>
  );
};

Events.propTypes = {
  numberOfDays: PropTypes.oneOf([1, 3, 7]).isRequired,
  events: PropTypes.arrayOf(Event.propTypes.event),
  onEventPress: PropTypes.func.isRequired,
  selectedDate: PropTypes.instanceOf(Date),
  times: PropTypes.arrayOf(PropTypes.string).isRequired
};

Events.defaultProps = {
  events: [],
  selectedDate: new Date()
};

export default Events;
