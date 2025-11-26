import React from 'react';
import { Text, StyleSheet, Platform } from 'react-native';
import { useTheme } from '../../theme';

const variants = {
  display: { fontSize: 40, fontWeight: '400' },
  title: { fontSize: 28, fontWeight: '400' },
  subtitle: { fontSize: 18, fontWeight: '400' },
  body: { fontSize: 16 },
  caption: { fontSize: 13 },
};

export default function ZText({ variant = 'body', color = 'textPrimary', style, children, ...props }) {
  const { palette, typography } = useTheme();
  const baseStyle = variants[variant] || variants.body;

  return (
    <Text
      {...props}
      style={[
        styles.base,
        baseStyle,
        { color: palette[color] ?? palette.textPrimary, fontFamily: getFontFamily(typography) },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const getFontFamily = (typography) => {
  if (Platform.OS === 'android') {
    return typography.fontFamily.androidFallback;
  }
  return typography.fontFamily.primary;
};

const styles = StyleSheet.create({
  base: {
    letterSpacing: 0.2,
  },
});
