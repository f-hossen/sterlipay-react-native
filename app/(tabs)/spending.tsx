import boxIcon from '@/assets/images/box-icon.png';
import spendingImg from '@/assets/images/spending.png';
import { Container } from '@/components/Container';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function Spending() {
  const router = useRouter();
  return (
    <Container useScroll={true} className="gap-4">
      {/* heading */}
      <View className="flex-row items-center">
        <TouchableOpacity onPress={() => router.replace('/home')} className="z-10">
          <View className="h-12 w-12 items-center justify-center rounded-md border-2">
            <ChevronLeft size={25} />
          </View>
        </TouchableOpacity>
        <Text className="absolute left-0 right-0 w-full text-center text-2xl font-semibold">
          Spending
        </Text>
      </View>

      {/* spending img */}
      <View className="py-1">
        <Image source={spendingImg} resizeMode="contain" className="h-[400px] w-full" />
      </View>

      {/* transations */}
      <View className="gap-4">
        <View className="flex-row justify-between">
          <Text className="text-xl font-semibold">This Month</Text>
          <Text className="text-secondary">See All</Text>
        </View>
        {/* 1 */}
        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-xl bg-sky-50">
            <Image source={boxIcon} resizeMode="contain" className="h-10 w-auto" />
          </View>
          <View>
            <Text className="text-md font-semibold">Uber</Text>
            <Text className="text-sm opacity-50"> 05 August , 10:00AM</Text>
          </View>
          <Text className="text-md ml-auto font-semibold text-red-500">-£54</Text>
        </View>
        {/* 2 */}

        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-xl bg-sky-50">
            <Image source={boxIcon} resizeMode="contain" className="h-10 w-auto" />
          </View>
          <View>
            <Text className="text-md font-semibold">Amazon UK</Text>
            <Text className="text-sm opacity-50"> 15 August , 11:00AM</Text>
          </View>
          <Text className="text-md ml-auto font-semibold text-red-500">-£23</Text>
        </View>

        {/* 3 */}
        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-xl bg-sky-50">
            <Image source={boxIcon} resizeMode="contain" className="h-10 w-auto" />
          </View>
          <View>
            <Text className="text-md font-semibold">John Lewis</Text>
            <Text className="text-sm opacity-50"> 13 August , 10:00AM</Text>
          </View>
          <Text className="text-md ml-auto font-semibold text-red-500">-£33</Text>
        </View>
      </View>
    </Container>
  );
}
