import React from "react";
import { ScrollView, View, Text, StyleSheet } from "react-native";

interface TableProps {
  children: React.ReactNode;
  style?: any;
}

export const Table: React.FC<TableProps> = ({ children, style }) => {
  return (
    <ScrollView horizontal>
      <View style={[styles.table, style]}>{children}</View>
    </ScrollView>
  );
};

export const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <View style={styles.header}>{children}</View>;
};

export const TableBody: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <View style={styles.body}>{children}</View>;
};

export const TableFooter: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <View style={styles.footer}>{children}</View>;
};

export const TableRow: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <View style={styles.row}>{children}</View>;
};

export const TableHead: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <Text style={styles.head}>{children}</Text>;
};

export const TableCell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <Text style={styles.cell}>{children}</Text>;
};

export const TableCaption: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <Text style={styles.caption}>{children}</Text>;
};

const styles = StyleSheet.create({
  table: {
    width: "100%",
  },
  header: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f9f9f9",
  },
  body: {
    flexDirection: "column",
  },
  footer: {
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f0f0f0",
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  head: {
    flex: 1,
    padding: 10,
    fontWeight: "600",
    color: "#555",
  },
  cell: {
    flex: 1,
    padding: 10,
    color: "#222",
  },
  caption: {
    textAlign: "center",
    marginTop: 8,
    color: "#777",
    fontSize: 12,
  },
});
