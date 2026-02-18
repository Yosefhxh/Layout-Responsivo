import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';

const Container = ({ children, style }) => {
  const { width } = useWindowDimensions();
  const maxWidth = width >= 1024 ? 980 : '100%';
  const horizontalPadding = width >= 1024 ? 28 : width >= 768 ? 22 : width >= 667 ? 16 : 12;

  return (
    <View style={[styles.container, { maxWidth, width: '100%', paddingHorizontal: horizontalPadding }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
});

export default Container;