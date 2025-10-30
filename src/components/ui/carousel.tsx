import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
} from "react";
import {
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import { ArrowLeft, ArrowRight } from "lucide-react-native";

const { width, height } = Dimensions.get("window");

type CarouselApi = {
  scrollPrev: () => void;
  scrollNext: () => void;
};

type CarouselProps = {
  data: any[];
  renderItem: ({ item, index }: { item: any; index: number }) => React.ReactElement;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};

type CarouselContextType = {
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  currentIndex: number;
};

const CarouselContext = createContext<CarouselContextType | null>(null);

export function useCarousel() {
  const ctx = useContext(CarouselContext);
  if (!ctx) throw new Error("useCarousel must be used within a <Carousel />");
  return ctx;
}

export const Carousel: React.FC<CarouselProps> = ({
  data,
  renderItem,
  setApi,
  orientation = "horizontal",
}) => {
  const flatListRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const scrollToIndex = (i: number) => {
    flatListRef.current?.scrollToIndex({ index: i, animated: true });
    setIndex(i);
  };

  const scrollPrev = useCallback(() => {
    if (index > 0) scrollToIndex(index - 1);
  }, [index]);

  const scrollNext = useCallback(() => {
    if (index < data.length - 1) scrollToIndex(index + 1);
  }, [index]);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const size = orientation === "horizontal" ? width : height;
    const newIndex = Math.round(
      event.nativeEvent.contentOffset[orientation === "horizontal" ? "x" : "y"] /
        size
    );
    if (newIndex !== index) setIndex(newIndex);
  };

  useEffect(() => {
    setApi?.({ scrollPrev, scrollNext });
  }, [scrollPrev, scrollNext]);

  return (
    <CarouselContext.Provider
      value={{
        scrollPrev,
        scrollNext,
        canScrollPrev: index > 0,
        canScrollNext: index < data.length - 1,
        currentIndex: index,
      }}
    >
      <View style={styles.container}>
        <FlatList
          ref={flatListRef}
          data={data}
          renderItem={renderItem}
          keyExtractor={(_, i) => i.toString()}
          horizontal={orientation === "horizontal"}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
        />
        <CarouselPrevious />
        <CarouselNext />
      </View>
    </CarouselContext.Provider>
  );
};

const CarouselPrevious: React.FC = () => {
  const { scrollPrev, canScrollPrev } = useCarousel();
  return (
    <TouchableOpacity
      style={[styles.navButton, { left: 10, opacity: canScrollPrev ? 1 : 0.3 }]}
      onPress={scrollPrev}
      disabled={!canScrollPrev}
    >
      <ArrowLeft size={22} color="#000" />
    </TouchableOpacity>
  );
};

const CarouselNext: React.FC = () => {
  const { scrollNext, canScrollNext } = useCarousel();
  return (
    <TouchableOpacity
      style={[styles.navButton, { right: 10, opacity: canScrollNext ? 1 : 0.3 }]}
      onPress={scrollNext}
      disabled={!canScrollNext}
    >
      <ArrowRight size={22} color="#000" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  navButton: {
    position: "absolute",
    top: "45%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 8,
    elevation: 3,
    zIndex: 10,
  },
});
