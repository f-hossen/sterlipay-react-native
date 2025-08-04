import { ReactNode } from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ContainerProps = {
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  className?: string;
  useScroll?: boolean;
};

export const Container = ({ children, style, className, useScroll }: ContainerProps) => {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <StatusBar barStyle="dark-content" />
      {useScroll ? (
        <ScrollView
          contentContainerStyle={[
            {
              flexGrow: 1,
              paddingHorizontal: 16,
              paddingBottom: 16,
              paddingTop: Platform.OS === 'android' ? insets.top : 0,
            },
            style,
          ]}>
          <View className={className}>{children}</View>
        </ScrollView>
      ) : (
        <View
          style={[
            {
              flex: 1,
              paddingHorizontal: 16,
              paddingBottom: 16,
              paddingTop: Platform.OS === 'android' ? insets.top : 0,
            },
            style,
          ]}
          className={className}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
};
