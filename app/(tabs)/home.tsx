import cardImg from '@/assets/images/card-container.png';
import notificationIcon from '@/assets/images/notification-icon.png';
import userImg from '@/assets/images/user-img.jpg';
import { Container } from '@/components/Container';
import { FontAwesome } from '@expo/vector-icons';
import {
  ArrowDown,
  ArrowUpIcon,
  CircleDollarSign,
  Download,
  ShoppingCart,
  UploadCloud,
} from 'lucide-react-native';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  return (
    <Container className="gap-10" useScroll={true}>
      {/* user info */}
      <View className="flex-row items-center gap-4">
        <Image source={userImg} resizeMode="cover" className="h-[50px] w-[50px] rounded-full" />
        <View className="">
          <Text>Welcome back</Text>
          <Text className="text-xl font-bold">John Smith</Text>
        </View>
        <TouchableOpacity className="ml-auto">
          <Image source={notificationIcon} resizeMode="cover" className="h-[30px] w-[30px]" />
        </TouchableOpacity>
      </View>

      {/* cards info */}
      <View className="items-center gap-3">
        <Image source={cardImg} resizeMode="contain" className="h-[220px] w-full" />
        {/* cta */}
        <View className="w-full flex-row justify-between px-2">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <TouchableOpacity>
              <ArrowUpIcon size={25} />
            </TouchableOpacity>
          </View>
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <TouchableOpacity>
              <ArrowDown size={25} />
            </TouchableOpacity>
          </View>
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <TouchableOpacity>
              <CircleDollarSign size={25} />
            </TouchableOpacity>
          </View>
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <TouchableOpacity>
              <UploadCloud size={25} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* transations */}
      <View className="gap-4">
        <View className="flex-row justify-between">
          <Text>Transaction</Text>
          <TouchableOpacity>
            <Text className="text-secondary">See All</Text>
          </TouchableOpacity>
        </View>

        {/* Spotify */}
        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <FontAwesome name="spotify" size={25} color="green" />
          </View>
          <View>
            <Text>Spotify</Text>
            <Text className="text-sm opacity-50">Music</Text>
          </View>
          <Text className="ml-auto">-£30</Text>
        </View>

        {/*Apple */}
        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <FontAwesome name="apple" size={25} color="black" />
          </View>
          <View>
            <Text>Apple Store</Text>
            <Text className="text-sm opacity-50">Entertainment</Text>
          </View>
          <Text className="ml-auto">-£20</Text>
        </View>

        {/*Money transfer  */}
        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <Download size={25} color="black" />
          </View>
          <View>
            <Text>Money Transfer</Text>
            <Text className="text-sm opacity-50">Transaction</Text>
          </View>
          <Text className="ml-auto text-secondary">+£300</Text>
        </View>

        {/*Grocery */}
        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <ShoppingCart size={25} color={'orange'} />
          </View>
          <View>
            <Text>Grocery</Text>
            <Text className="text-sm opacity-50">Shopping</Text>
          </View>
          <Text className="ml-auto">-£88</Text>
        </View>
      </View>
    </Container>
  );
}
