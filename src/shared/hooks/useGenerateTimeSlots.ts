import { useMemo } from 'react';
import moment from 'moment';

interface TimeSlot {
  label: string;
  value: string;
  disabled: boolean;
}

export const useGenerateTimeSlots = (
  startTime: string,
  endTime: string,
  interval = 60,
  disabledTimes: string[] = [],
  selectDate: string,
): TimeSlot[] => {
  return useMemo(() => {
    const slots: TimeSlot[] = [];
    const start = moment(startTime, 'HH:mm');
    const end = moment(endTime, 'HH:mm');
    const isToday = moment(selectDate).isSame(moment(), 'day');
    const now = moment();

    while (start <= end) {
      if (!isToday || start > now) {
        const timeString = start.format('HH:mm');
        const isDisabled = disabledTimes.includes(timeString);
        slots.push({
          label: timeString,
          value: timeString,
          disabled: isDisabled,
        });
      }
      start.add(interval, 'minutes');
    }
    return slots;
  }, [startTime, endTime, interval, disabledTimes, selectDate]);
};
