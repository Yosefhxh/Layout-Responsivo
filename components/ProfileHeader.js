import React from 'react';
import { View, Text, StyleSheet, Image, useWindowDimensions } from 'react-native';

const ProfileHeader = ({ name, role, imageSource = require('../assets/icon.png') }) => {
  const { width } = useWindowDimensions();
  const avatarSize = width >= 1024 ? 132 : width >= 768 ? 124 : width >= 667 ? 112 : 104;

  return (
    <View style={styles.header}>
      <View style={styles.stackContainer}>
        <Image
          source={imageSource}
          style={[styles.avatar, { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 }]}
        />
        <View style={styles.onlineBadge} />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
        <Text style={styles.meta}>Disponible para proyectos</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  stackContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    backgroundColor: '#e5e7eb',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 6,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#22c55e',
    borderWidth: 3,
    borderColor: '#fff',
  },
  infoContainer: {
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  role: {
    color: '#334155',
    fontSize: 16,
    marginTop: 2,
  },
  meta: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 6,
  },
});

export default ProfileHeader;