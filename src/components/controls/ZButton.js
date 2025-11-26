import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator, View } from 'react-native';
import { useTheme } from '../../theme';
import ZText from '../typography/ZText';

export default function ZButton({
  label,
  onPress,
  loading,
  variant = 'primary',
  disabled,
  style,
  children,
}) {
  const { palette } = useTheme();
  const isDisabled = disabled || loading;

  const variantStyle = variant === 'secondary'
    ? {
        backgroundColor: palette.surfaceMuted,
        borderColor: palette.border,
        textColor: palette.textPrimary,
      }
    : {
        backgroundColor: palette.textPrimary,
        borderColor: palette.textPrimary,
        textColor: palette.background,
      };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      style={[
        styles.button,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
          opacity: isDisabled ? 0.7 : 1,
        },
        style,
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator color={variantStyle.textColor} />
        ) : children ? (
          children
        ) : (
          <ZText
            variant="subtitle"
            style={{ color: variantStyle.textColor }}
          >
            {label}
          </ZText>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 18,
    paddingVertical: 14,
    borderWidth: 1,
  },
  content: {
    alignItems: 'center',
  },
});
