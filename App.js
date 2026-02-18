import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Text,
  useWindowDimensions,
  TextInput,
  Image,
} from 'react-native';

const getBreakpoint = (width) => {
  if (width >= 1024) return 'desktop';
  if (width >= 768) return 'tablet';
  if (width >= 667) return 'phoneLandscape';
  return 'phonePortrait';
};

export default function App() {
  const { width } = useWindowDimensions();
  const breakpoint = getBreakpoint(width);
  const styles = createStyles(breakpoint, width);

  const firstSection = ['Lists', 'Broadcast messages', 'Starred', 'Linked devices'];
  const secondSection = ['Account', 'Privacy', 'Chats', 'Notifications', 'Storage and data'];

  const renderSection = (items) => (
    <View style={styles.sectionCard}>
      {items.map((item, index) => (
        <View key={item} style={[styles.itemRow, index !== items.length - 1 && styles.itemBorder]}>
          <View style={styles.itemLeft}>
            <View style={styles.itemIcon} />
            <Text style={styles.itemText}>{item}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          <Text style={styles.title}>Settings</Text>

          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>⌕</Text>
            <TextInput
              placeholder="Search"
              placeholderTextColor="#7c7f84"
              style={styles.searchInput}
            />
          </View>

          <View style={styles.profileCard}>
            <View style={styles.profileTopRow}>
              <View style={styles.profileLeft}>
                <Image source={require('./assets/icon.png')} style={styles.avatar} />
                <Text style={styles.profileName}>Yosef</Text>
              </View>
              <View style={styles.qrButton}>
                <Text style={styles.qrText}>⌗</Text>
              </View>
            </View>

            <View style={styles.itemRow}>
              <View style={styles.itemLeft}>
                <View style={styles.itemIcon} />
                <Text style={styles.itemText}>Avatar</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </View>
          </View>

          {renderSection(firstSection)}
          {renderSection(secondSection)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (breakpoint, width) => {
  const isPhonePortrait = breakpoint === 'phonePortrait';
  const isPhoneLandscape = breakpoint === 'phoneLandscape';
  const isTablet = breakpoint === 'tablet';
  const isDesktop = breakpoint === 'desktop';
  const horizontalPadding = isDesktop ? 22 : isTablet ? 18 : isPhoneLandscape ? 14 : 12;
  const contentMaxWidth = isDesktop ? 760 : isTablet ? 700 : width;

  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: '#000000',
    },
    scrollContent: {
      paddingVertical: isDesktop ? 24 : 16,
      alignItems: 'center',
    },
    container: {
      width: '100%',
      maxWidth: contentMaxWidth,
      paddingHorizontal: horizontalPadding,
    },
    title: {
      color: '#f8fafc',
      fontSize: isDesktop ? 46 : isTablet ? 40 : isPhoneLandscape ? 32 : 30,
      fontWeight: '700',
      marginBottom: 18,
    },
    searchBar: {
      backgroundColor: '#1b1d21',
      borderRadius: 16,
      height: isDesktop ? 60 : 54,
      paddingHorizontal: 14,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    searchIcon: {
      color: '#8a8d91',
      fontSize: 24,
      marginRight: 8,
    },
    searchInput: {
      flex: 1,
      color: '#f8fafc',
      fontSize: isDesktop ? 26 : isTablet ? 22 : isPhoneLandscape ? 20 : 18,
    },
    profileCard: {
      backgroundColor: '#111317',
      borderRadius: 14,
      marginTop: 8,
      marginBottom: 18,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#1f2329',
    },
    profileTopRow: {
      paddingHorizontal: 16,
      paddingVertical: 14,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    profileLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    avatar: {
      width: isDesktop ? 76 : isTablet ? 68 : isPhoneLandscape ? 62 : 56,
      height: isDesktop ? 76 : isTablet ? 68 : isPhoneLandscape ? 62 : 56,
      borderRadius: 999,
      backgroundColor: '#374151',
    },
    profileName: {
      color: '#f8fafc',
      fontSize: isDesktop ? 32 : isTablet ? 28 : isPhoneLandscape ? 26 : 22,
      fontWeight: '500',
    },
    qrButton: {
      width: isDesktop ? 62 : isTablet ? 56 : 52,
      height: isDesktop ? 62 : isTablet ? 56 : 52,
      borderRadius: 999,
      backgroundColor: '#2b2f35',
      alignItems: 'center',
      justifyContent: 'center',
    },
    qrText: {
      color: '#dde2e7',
      fontSize: 24,
      fontWeight: '600',
    },
    sectionCard: {
      backgroundColor: '#111317',
      borderRadius: 14,
      marginBottom: 18,
      borderWidth: 1,
      borderColor: '#1f2329',
      overflow: 'hidden',
    },
    itemRow: {
      minHeight: isDesktop ? 76 : isTablet ? 70 : 62,
      paddingHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    itemBorder: {
      borderBottomWidth: 1,
      borderBottomColor: '#20242b',
    },
    itemLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    itemIcon: {
      width: isDesktop ? 28 : 24,
      height: isDesktop ? 28 : 24,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#aeb4bc',
      opacity: 0.85,
    },
    itemText: {
      color: '#e5e7eb',
      fontSize: isDesktop ? 30 : isTablet ? 26 : isPhoneLandscape ? 24 : 20,
      fontWeight: '400',
    },
    chevron: {
      color: '#81858a',
      fontSize: isDesktop ? 40 : isTablet ? 34 : 30,
      lineHeight: isDesktop ? 44 : isTablet ? 38 : 34,
    },
  });
};