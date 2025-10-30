// src/components/ui/ChartContainer.tsx
import * as React from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import Svg from "react-native-svg";
import {
  VictoryChart,
  VictoryLine,
  VictoryBar,
  VictoryAxis,
  VictoryTheme,
  VictoryTooltip,
  VictoryLegend,
  VictoryLabel,
} from "victory-native";

type ThemeMap = { light: string; dark: string };

export type ChartConfig = {
  [k: string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType<any>;
  } & ({ color?: string; theme?: never } | { color?: never; theme: Partial<ThemeMap> });
};

type ChartContextProps = {
  config: ChartConfig;
  width: number;
  height: number;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

export function useChart() {
  const ctx = React.useContext(ChartContext);
  if (!ctx) throw new Error("useChart must be used within a <ChartContainer />");
  return ctx;
}

/**
 * ChartContainer
 * - Provides config context for child components
 * - Renders a VictoryChart sized to screen width (or optional height)
 *
 * Props:
 *  - config: ChartConfig to map series->label/color/icon
 *  - height?: number (chart height)
 *  - padding?: object passed to VictoryChart padding prop
 *  - children: Victory-compatible components (e.g. <VictoryLine .../>)
 *
 * Usage:
 * <ChartContainer config={...} height={260}>
 *    <VictoryLine name="series1" data={[...]} />
 * </ChartContainer>
 */
export const ChartContainer: React.FC<
  {
    config: ChartConfig;
    height?: number;
    padding?: { top?: number; bottom?: number; left?: number; right?: number } | number;
    children: React.ReactNode;
    theme?: any;
  } & React.ComponentProps<typeof View>
> = ({ config, height = 240, padding = 40, children, style, theme = VictoryTheme.material, ...props }) => {
  const { width } = Dimensions.get("window");
  // Slight margin for general padding
  const chartWidth = Math.round(width - 32);

  return (
    <ChartContext.Provider value={{ config, width: chartWidth, height }}>
      <View style={[styles.container, style]} {...props}>
        {/* Victory renders into react-native-svg automatically */}
        <Svg width={chartWidth} height={height} style={{ position: "absolute", left: 0, top: 0 }} />
        <ScrollView horizontal contentContainerStyle={{ width: chartWidth }}>
          <VictoryChart
            width={chartWidth}
            height={height}
            padding={padding as any}
            theme={theme}
            domainPadding={{ x: 8, y: 8 }}
          >
            {children}
          </VictoryChart>
        </ScrollView>
      </View>
    </ChartContext.Provider>
  );
};

/**
 * ChartTooltip (re-export of VictoryTooltip)
 * - Use this as labelComponent in Victory primitives:
 *   <VictoryLine labelComponent={<ChartTooltip />} labels={({ datum }) => datum.y} />
 *
 * Notes: VictoryTooltip is SVG-based and renders inside the chart SVG.
 */
export const ChartTooltip = (props: React.ComponentProps<typeof VictoryTooltip>) => {
  return <VictoryTooltip {...props} />;
};

/**
 * ChartLegendContent
 * - RN legend renderer using config and payload (payload like VictoryLegend expects).
 * - Use this below/above the chart to display labels & color boxes.
 *
 * Props:
 *  - payload: array of { name, symbol, color, label } as VictoryLegend provides
 *  - hideIcon?: boolean
 *  - nameKey?: string
 */
export const ChartLegendContent: React.FC<{
  payload?: Array<{ name?: string; symbol?: any; color?: string; label?: React.ReactNode; value?: any }>;
  hideIcon?: boolean;
  nameKey?: string;
  verticalAlign?: "top" | "bottom";
}> = ({ payload = [], hideIcon = false, nameKey, verticalAlign = "bottom" }) => {
  if (!payload || !payload.length) return null;

  return (
    <View style={[styles.legendContainer, verticalAlign === "top" ? { paddingBottom: 8 } : { paddingTop: 8 }]}>
      {payload.map((item, idx) => {
        const label = item.label ?? item.name ?? item.value ?? nameKey ?? `series-${idx}`;
        return (
          <View key={String(idx)} style={styles.legendItem}>
            {!hideIcon ? <View style={[styles.legendSwatch, { backgroundColor: item.color ?? "#888" }]} /> : null}
            <Text style={styles.legendLabel}>{label}</Text>
          </View>
        );
      })}
    </View>
  );
};

/**
 * ChartTooltipContent
 * - A fallback RN tooltip UI you can show outside the SVG (for example, in a portal or overlay)
 * - Accepts `payload` shaped like the Recharts payload or Victory datum array.
 *
 * Example: <ChartTooltipContent payload={[{ name: 'Series A', value: 123, color: '#ff0' }]} />
 */
export const ChartTooltipContent: React.FC<{
  payload?: Array<{ name?: string; value?: any; color?: string; label?: React.ReactNode }>;
  hideLabel?: boolean;
  hideIndicator?: boolean;
}> = ({ payload = [], hideLabel = false, hideIndicator = false }) => {
  if (!payload || !payload.length) return null;

  return (
    <View style={styles.tooltipBox}>
      {!hideLabel ? (
        <Text style={[styles.tooltipLabel, { marginBottom: 6 }]}>{payload[0].label ?? payload[0].name}</Text>
      ) : null}

      {payload.map((p, i) => (
        <View key={i} style={styles.tooltipRow}>
          {!hideIndicator ? <View style={[styles.tooltipSwatch, { backgroundColor: p.color ?? "#333" }]} /> : null}
          <View style={{ flex: 1 }}>
            <Text style={styles.tooltipText}>{p.label ?? p.name}</Text>
          </View>
          {p.value !== undefined ? <Text style={styles.tooltipValue}>{String(p.value)}</Text> : null}
        </View>
      ))}
    </View>
  );
};

/**
 * ChartStyle
 * - On web this injected CSS variables into the DOM; on React Native CSS variables are not used.
 * - We export a no-op for compatibility.
 */
export const ChartStyle: React.FC<{ id?: string; config: ChartConfig }> = () => {
  return null;
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    backgroundColor: "transparent",
  },
  legendContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 12 as any, // RN doesn't support gap: workaround below if needed
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
  },
  legendSwatch: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 13,
    color: "#111",
  },
  tooltipBox: {
    minWidth: 120,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 6,
  },
  tooltipLabel: {
    fontSize: 13,
    fontWeight: "700",
  },
  tooltipRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
  },
  tooltipSwatch: {
    width: 10,
    height: 10,
    borderRadius: 2,
    marginRight: 8,
  },
  tooltipText: {
    fontSize: 12,
    color: "#444",
  },
  tooltipValue: {
    fontFamily: "monospace",
    color: "#111",
    marginLeft: 8,
  },
});
