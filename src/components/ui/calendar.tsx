// Calendar.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import dayjs from "dayjs";

export interface CalendarProps {
  selectedDate?: Date;
  onSelectDate?: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate = new Date(), onSelectDate }) => {
  const [currentMonth, setCurrentMonth] = React.useState(selectedDate);

  const daysInMonth = dayjs(currentMonth).daysInMonth();
  const startOfMonth = dayjs(currentMonth).startOf("month").day();
  const today = dayjs();

  const prevMonth = () => setCurrentMonth(dayjs(currentMonth).subtract(1, "month").toDate());
  const nextMonth = () => setCurrentMonth(dayjs(currentMonth).add(1, "month").toDate());

  const handleSelectDate = (day: number) => {
    const selected = dayjs(currentMonth).date(day).toDate();
    onSelectDate?.(selected);
  };

  const renderDays = () => {
    const days = [];

    // Empty slots for days before start of month
    for (let i = 0; i < startOfMonth; i++) {
      days.push(<View key={`empty-${i}`} style={styles.emptyDay} />);
    }

    // Actual days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = dayjs(currentMonth).date(day);
      const isToday = date.isSame(today, "day");
      const isSelected = selectedDate && date.isSame(selectedDate, "day");

      days.push(
        <TouchableOpacity
          key={day}
          style={[
            styles.day,
            isSelected && styles.daySelected,
            isToday && styles.dayToday,
          ]}
          onPress={() => handleSelectDate(day)}
        >
          <Text
            style={[
              styles.dayText,
              isSelected && styles.dayTextSelected,
              isToday && styles.dayTextToday,
            ]}
          >
            {day}
          </Text>
        </TouchableOpacity>,
      );
    }

    return days;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={prevMonth}>
          <ChevronLeft size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.monthText}>
          {dayjs(currentMonth).format("MMMM YYYY")}
        </Text>
        <TouchableOpacity onPress={nextMonth}>
          <ChevronRight size={20} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Days of week */}
      <View style={styles.weekRow}>
        {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
          <Text key={d} style={styles.weekText}>
            {d}
          </Text>
        ))}
      </View>

      {/* Calendar grid */}
      <View style={styles.daysGrid}>{renderDays()}</View>
    </View>
  );
};

export { Calendar };

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  monthText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  weekText: {
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "500",
    color: "#666",
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  emptyDay: {
    width: "14.28%",
    height: 40,
  },
  day: {
    width: "14.28%",
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },
  dayText: {
    fontSize: 14,
    color: "#222",
  },
  dayToday: {
    borderWidth: 1,
    borderColor: "#2563EB",
  },
  daySelected: {
    backgroundColor: "#2563EB",
  },
  dayTextSelected: {
    color: "#fff",
  },
  dayTextToday: {
    fontWeight: "600",
    color: "#2563EB",
  },
});
