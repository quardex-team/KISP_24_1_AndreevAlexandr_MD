import { Text, type TextProps } from 'react-native';

export function AppText({ style, ...props }: TextProps) {
  return <Text {...props} style={[{ fontFamily: 'SF Pro Display', fontWeight: '600' }, style]} />;
}
