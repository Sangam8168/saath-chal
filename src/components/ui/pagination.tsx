import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react-native";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pages = getPages(currentPage, totalPages);

  return (
    <View style={styles.container}>
      {/* Previous */}
      <Pressable
        style={[styles.button, currentPage === 1 && styles.disabled]}
        onPress={() => currentPage > 1 && onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ChevronLeft size={18} color="#374151" />
        <Text style={styles.text}>Previous</Text>
      </Pressable>

      {/* Page numbers */}
      <View style={styles.pages}>
        {pages.map((page, index) =>
          typeof page === "number" ? (
            <Pressable
              key={index}
              onPress={() => onPageChange(page)}
              style={[
                styles.pageButton,
                currentPage === page && styles.activePage,
              ]}
            >
              <Text
                style={[
                  styles.pageText,
                  currentPage === page && styles.activeText,
                ]}
              >
                {page}
              </Text>
            </Pressable>
          ) : (
            <View key={index} style={styles.ellipsis}>
              <MoreHorizontal size={16} color="#6b7280" />
            </View>
          )
        )}
      </View>

      {/* Next */}
      <Pressable
        style={[styles.button, currentPage === totalPages && styles.disabled]}
        onPress={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <Text style={styles.text}>Next</Text>
        <ChevronRight size={18} color="#374151" />
      </Pressable>
    </View>
  );
};

// Helper: return a compact pagination range like [1, 2, '...', 8, 9, 10]
function getPages(current: number, total: number): (number | string)[] {
  const delta = 2;
  const pages: (number | string)[] = [];

  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      (i >= current - delta && i <= current + delta)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return pages;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 16,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 4,
  },
  disabled: {
    opacity: 0.4,
  },
  text: {
    color: "#111827",
    fontSize: 14,
    fontWeight: "500",
    marginHorizontal: 4,
  },
  pages: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 8,
  },
  pageButton: {
    backgroundColor: "#f9fafb",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginHorizontal: 2,
  },
  activePage: {
    backgroundColor: "#e5e7eb",
  },
  pageText: {
    color: "#111827",
    fontSize: 14,
  },
  activeText: {
    fontWeight: "700",
  },
  ellipsis: {
    paddingHorizontal: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Pagination;
