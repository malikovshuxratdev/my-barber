import { Alert, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { groupBy } from 'lodash';
import {
  CalendarProvider,
  CalendarUtils,
  TimelineEventProps,
  TimelineList,
  TimelineProps,
  WeekCalendar,
} from 'react-native-calendars';
import moment from 'moment';
import { getBarberOrderData, getBarberOrders, useAppDispatch } from '~store';

const INITIAL_TIME = { hour: 9, minutes: 0 };

export const CalendarComponent: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(moment().format('YYYY-MM-DD'));
  const [eventsByDate, setEventsByDate] = useState<{
    [key: string]: TimelineEventProps[];
  }>({});
  const dispatch = useAppDispatch();
  const barberOrders = getBarberOrderData();

  const onDateChanged = (date: string) => {
    setCurrentDate(date);
    dispatch(getBarberOrders({ date: date }));
  };

  useEffect(() => {
    dispatch(getBarberOrders({ date: currentDate })); // Bugungi sanani qo‘llab buyurtmalarni olamiz
  }, [dispatch, currentDate]);

  useEffect(() => {
    const convertOrdersToEvents = () => {
      return barberOrders?.map(order => {
        const startTime = moment(order.timestamp).format('YYYY-MM-DD HH:mm:ss');
        const endTime = moment(order.timestamp)
          .add(1, 'hour')
          .format('YYYY-MM-DD HH:mm:ss');

        return {
          id: order.order_id,
          start: startTime,
          end: endTime,
          title: order.client_last_name + ' ' + order.client_first_name,
          summary: order.services.map(service => service.name).join('\n'),
          color: 'white',
        } as TimelineEventProps;
      });
    };

    const events = convertOrdersToEvents();
    const groupedEvents = groupBy(events, e =>
      CalendarUtils.getCalendarDateString(e.start),
    );
    setEventsByDate(groupedEvents);
  }, [barberOrders]);

  const onMonthChange = (month: any, updateSource: any) => {};

  // const createNewEvent: TimelineProps['onBackgroundLongPress'] = (
  //   timeString,
  //   timeObject,
  // ) => {
  //   const hourString = `${(timeObject.hour + 1).toString().padStart(2, '0')}`;
  //   const minutesString = `${timeObject.minutes.toString().padStart(2, '0')}`;

  //   const newEvent = {
  //     id: 'draft',
  //     start: `${timeString}`,
  //     end: `${timeObject.date} ${hourString}:${minutesString}:00`,
  //     title: 'New Event',
  //     color: 'white',
  //   };

  //   if (timeObject.date) {
  //     const updatedEventsByDate = { ...eventsByDate };

  //     if (eventsByDate[timeObject.date]) {
  //       updatedEventsByDate[timeObject.date] = [
  //         ...eventsByDate[timeObject.date],
  //         newEvent,
  //       ];
  //     } else {
  //       updatedEventsByDate[timeObject.date] = [newEvent];
  //     }
  //     setEventsByDate(updatedEventsByDate);
  //   }
  // };

  // const approveNewEvent: TimelineProps['onBackgroundLongPressOut'] = (
  //   _timeString,
  //   timeObject,
  // ) => {
  //   Alert.prompt('New Event', 'Enter event title', [
  //     {
  //       text: 'Cancel',
  //       onPress: () => {
  //         if (timeObject.date) {
  //           const updatedEvents = {
  //             ...eventsByDate,
  //             [timeObject.date]: filter(
  //               eventsByDate[timeObject.date],
  //               e => e.id !== 'draft',
  //             ),
  //           };
  //           setEventsByDate(updatedEvents);
  //         }
  //       },
  //     },
  //     {
  //       text: 'Create',
  //       onPress: eventTitle => {
  //         if (timeObject.date) {
  //           const draftEvent = find(eventsByDate[timeObject.date], {
  //             id: 'draft',
  //           });
  //           if (draftEvent) {
  //             draftEvent.id = undefined;
  //             draftEvent.title = eventTitle ?? 'New Event';
  //             draftEvent.color = 'lightgreen';
  //             const updatedEvents = {
  //               ...eventsByDate,
  //               [timeObject.date]: [...eventsByDate[timeObject.date]],
  //             };
  //             setEventsByDate(updatedEvents);
  //           }
  //         }
  //       },
  //     },
  //   ]);
  // };

  const todayHour = moment().hour();
  const timelineProps: Partial<TimelineProps> = {
    format24h: true,
    // onBackgroundLongPress: createNewEvent,
    // onBackgroundLongPressOut: approveNewEvent,
    scrollToFirst: true,
    start: 0,
    end: 24,
    unavailableHours: [{ start: 0, end: todayHour }],
    overlapEventsSpacing: 8,
    rightEdgeSpacing: 8,
    onEventPress: () => Alert.alert('Pressed Event'),
    styles: {
      textDayStyle: {
        color: 'red',
        height: 10,
      },
    },
  };

  const today = moment();
  const todayDate = today.format('YYYY-MM-DD');

  return (
    <CalendarProvider
      date={todayDate}
      onDateChanged={onDateChanged}
      onMonthChange={onMonthChange}
      showTodayButton
      disabledOpacity={0.6}
      style={styles.container}>
      <WeekCalendar />

      <TimelineList
        events={eventsByDate}
        timelineProps={timelineProps}
        showNowIndicator
        scrollToNow
        // scrollToFirst={false}
        // renderItem={
        //   (timelineProps, info) => (
        //     <View>
        //       <Text>{JSON.stringify(timelineProps)}</Text>
        //       <Text>{JSON.stringify(info)}</Text>
        //     </View>
        //   )
        // }
        initialTime={INITIAL_TIME}
      />
    </CalendarProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
});
