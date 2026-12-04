import Ionicons from '@expo/vector-icons/Ionicons';
import { usePathname, useRouter } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, fontSize, radius, spacing } from '@/constants/theme';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

type NavRoute = '/' | '/playlists' | '/update' | '/about';

interface NavItem {
  route: NavRoute;
  label: string;
  icon: IoniconName;
  activeIcon: IoniconName;
}

const NAV_ITEMS: NavItem[] = [
  { route: '/', label: 'Beranda', icon: 'tv-outline', activeIcon: 'tv' },
  { route: '/playlists', label: 'Playlist Saya', icon: 'albums-outline', activeIcon: 'albums' },
  {
    route: '/update',
    label: 'Update',
    icon: 'cloud-download-outline',
    activeIcon: 'cloud-download',
  },
  {
    route: '/about',
    label: 'Tentang',
    icon: 'information-circle-outline',
    activeIcon: 'information-circle',
  },
];

export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  const isActive = (route: NavRoute) => pathname === route;

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, spacing.sm) }]}>
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.route);
        return (
          <Pressable
            key={item.route}
            focusable
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={item.label}
            onPress={() => {
              if (!active) router.navigate(item.route);
            }}
            style={({ pressed }) => [
              styles.item,
              active && styles.itemActive,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name={active ? item.activeIcon : item.icon}
              size={22}
              color={active ? colors.primary : colors.textMuted}
            />
            <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
              {item.label}
            </Text>
            {active ? <View style={styles.activeIndicator} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundAlt,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    gap: 3,
  },
  itemActive: {
    backgroundColor: colors.primarySoft,
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    color: colors.textMuted,
    fontSize: fontSize.xs,
    fontWeight: '700',
  },
  labelActive: {
    color: colors.primary,
    fontWeight: '900',
  },
  activeIndicator: {
    position: 'absolute',
    top: 2,
    width: 20,
    height: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
});
