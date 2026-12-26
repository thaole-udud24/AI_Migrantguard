import type { Block } from '@migrantguard/app-core';
import { chart as SERIES } from '@migrantguard/ui-tokens';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';
import { styles as kit } from '../ui/kit';

type Chart = Extract<Block, { type: 'chart' }>;
const fmt = (v: number) => v.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
const colorAt = (i: number) => SERIES[i % SERIES.length]!;

function Legend({ names }: { names: string[] }) {
  return (
    <View style={[kit.wrap, { gap: 14 }]}>
      {names.map((name, i) => (
        <View key={name} style={kit.row}>
          <View style={[styles.swatch, { backgroundColor: colorAt(i) }]} />
          <Text style={kit.muted}>{name}</Text>
        </View>
      ))}
    </View>
  );
}

export function ChartView({ block }: { block: Chart }) {
  const values = block.series.flatMap((s) => s.values).filter((v): v is number => v !== null);
  if (!values.some((v) => v !== 0)) {
    return <Text style={kit.muted}>{block.empty ?? 'Chưa đủ dữ liệu để vẽ biểu đồ.'}</Text>;
  }
  const summary = block.series
    .map(
      (s) =>
        `${s.name}: ${block.labels.map((l, i) => `${l} ${s.values[i] === null ? 'chưa đủ dữ liệu' : fmt(s.values[i]!)}`).join(', ')}`,
    )
    .join('. ');

  if (block.chart === 'donut') {
    const data = block.series[0]!.values.map((v) => Math.max(0, v ?? 0));
    const total = data.reduce((a, b) => a + b, 0) || 1;
    return (
      <View style={{ gap: 12, alignItems: 'center' }} accessible accessibilityLabel={summary}>
        <Svg width={140} height={140} viewBox="0 0 42 42" rotation={-90}>
          {data.map((v, i) => (
            <Circle
              key={block.labels[i]}
              cx="21"
              cy="21"
              r="15.9"
              fill="none"
              strokeWidth="6"
              stroke={colorAt(i)}
              strokeDasharray={`${(v / total) * 100} ${100 - (v / total) * 100}`}
              strokeDashoffset={-(data.slice(0, i).reduce((a, b) => a + b, 0) / total) * 100}
            />
          ))}
        </Svg>
        <Legend names={block.labels.map((l, i) => `${l} ${Math.round((data[i]! / total) * 100)}%`)} />
      </View>
    );
  }

  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  return (
    <View style={{ gap: 6 }} accessible accessibilityLabel={summary}>
      {block.chart === 'line' ? (
        <Svg width="100%" height={130} viewBox="0 -4 100 108" preserveAspectRatio="none">
          {block.series.map((s, i) => (
            <Polyline
              key={s.name}
              fill="none"
              stroke={colorAt(i)}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              points={s.values
                .map((v, j) =>
                  v === null
                    ? ''
                    : `${block.labels.length === 1 ? 50 : (j / (block.labels.length - 1)) * 100},${100 - ((v - min) / (max - min || 1)) * 92}`,
                )
                .filter(Boolean)
                .join(' ')}
            />
          ))}
        </Svg>
      ) : (
        <View style={styles.bars}>
          {block.labels.map((label, i) => (
            <View key={label} style={styles.group}>
              {block.series.map((s, j) => (
                <View
                  key={s.name}
                  style={[
                    styles.bar,
                    {
                      backgroundColor: colorAt(j),
                      height: `${s.values[i] === null ? 0 : (Math.max(0, s.values[i]!) / max) * 100}%`,
                    },
                  ]}
                />
              ))}
            </View>
          ))}
        </View>
      )}
      <View style={{ flexDirection: 'row' }}>
        {block.labels.map((label) => (
          <Text key={label} style={styles.axis} numberOfLines={1}>
            {label}
          </Text>
        ))}
      </View>
      <Legend names={block.series.map((s) => s.name)} />
    </View>
  );
}

const styles = StyleSheet.create({
  swatch: { width: 10, height: 10, borderRadius: 3 },
  bars: { flexDirection: 'row', height: 130, gap: 6 },
  group: { flex: 1, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 3 },
  bar: { flex: 1, maxWidth: 16, borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  axis: { flex: 1, textAlign: 'center', fontSize: 10, color: '#5E6B8C' },
});
