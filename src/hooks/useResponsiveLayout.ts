import { useWindowDimensions } from 'react-native';

export function useResponsiveLayout() {
  const { height, width } = useWindowDimensions();

  return {
    height,
    isCompact: width < 430,
    isTablet: width >= 700,
    isWide: width >= 900,
    width,
  };
}
