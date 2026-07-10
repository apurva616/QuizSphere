/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    primary: "#BC74F7",
    primaryDark: "#A855F7",

    background: "#F8FAFC",
    card: "#FFFFFF",

    text: "#020305",
    secondaryText: "#64748B",

    border: "#E5E7EB",

    success: "#22C55E",
    error: "#EF4444",

    icon: "#64748B",

    tint: "#BC74F7",
    tabIconDefault: "#94A3B8",
    tabIconSelected: "#BC74F7",
  },

  dark: {
    primary: "#BC74F7",
    primaryDark: "#D8B4FE",

    background: "#0F172A",
    card: "#1E293B",

    text: "#F8FAFC",
    secondaryText: "#CBD5E1",

    border: "#334155",

    success: "#4ADE80",
    error: "#F87171",

    icon: "#CBD5E1",

    tint: "#BC74F7",
    tabIconDefault: "#64748B",
    tabIconSelected: "#BC74F7",
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
