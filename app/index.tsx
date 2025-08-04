import bgImg from '@/assets/images/bg.png';
import { Container } from '@/components/Container';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, Text, TextInput, TouchableOpacity, View } from 'react-native';
const Index = () => {
  const router = useRouter();

  return (
    <Container>
      <ImageBackground
        source={bgImg}
        resizeMode="cover"
        className="mx-auto flex-1 items-center justify-center">
        <View className="mb-16 gap-20 rounded-2xl border border-black/20 bg-white/20 p-16">
          {/* sign up btn */}
          <View className="gap-6">
            <Text className="font-poppins text-center text-3xl text-black">Sterlipay</Text>
            <Text className="font-poppins text-center">Create an account instantly</Text>
          </View>

          {/* inputs */}
          <View className="mx-auto w-[200px] gap-8">
            <TextInput
              placeholder="Email or phone number"
              className="p-3 text-primary"
              placeholderTextColor={'#aaaaaa'}
            />
            <TextInput
              placeholder="Password"
              className="p-3 text-primary"
              placeholderTextColor={'#aaaaaa'}
            />
          </View>

          {/* CTA btn */}
          <View className="gap-6">
            <TouchableOpacity
              onPress={() => router.replace('/(tabs)/home')}
              className="rounded-md bg-gray-200 p-4">
              <Text className="text-center text-3xl">Sign up</Text>
            </TouchableOpacity>
            {/* text */}
            <View className="mx-auto flex-row gap-2">
              <Text className="font-poppins text-center">Have an account?</Text>
              <TouchableOpacity onPress={() => router.replace('/(tabs)/home')}>
                <Text className="font-poppins text-center">Sign in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </Container>
  );
};

export default Index;
