import userImg from '@/assets/images/user-img.jpg';
import { Container } from '@/components/Container';
import { router } from 'expo-router';
import {
  Bell,
  History,
  Languages,
  LockKeyhole,
  LucideCircleHelp,
  MessageSquareQuoteIcon,
  MoreVertical,
  UserPenIcon,
} from 'lucide-react-native';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
export default function Settings() {
  return (
    <Container useScroll={true} className="h-full w-full flex-1">
      {/* header */}
      <View className="flex-row justify-between px-6">
        <TouchableOpacity>
          <Bell size={25} color={'#000000'} />
        </TouchableOpacity>
        <View className="flex-row gap-6">
          <TouchableOpacity>
            <History size={25} color={'#000000'} />
          </TouchableOpacity>
          <TouchableOpacity>
            <MoreVertical size={25} color={'#000000'} />
          </TouchableOpacity>
        </View>
      </View>

      {/* user info */}

      <View className="mt-20 items-center gap-2">
        <Image source={userImg} resizeMode="cover" className="h-[115px] w-[115px] rounded-xl" />
        <Text className="text-xl font-semibold">John Smith</Text>
        <Text>youremail@domain.com | +01 234 567 89</Text>
      </View>

      {/* cards container*/}
      <View className="gap-8 pt-8">
        {/* card-1 */}
        <View
          className="gap-3 rounded-xl p-6"
          style={{
            backgroundColor: '#fff',
            elevation: 6,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
          }}>
          <View className="flex-row items-center gap-4">
            <UserPenIcon size={25} color={'#000000'} />
            <Text className="text-sm">Edit profile information</Text>
          </View>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-4">
              <Bell size={25} color={'#000000'} />
              <Text className="text-sm">Notifications</Text>
            </View>
            <TouchableOpacity>
              <Text className="text-secondary">ON</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-4">
              <Languages size={25} color={'#000000'} />
              <Text className="text-sm">Language</Text>
            </View>
            <TouchableOpacity>
              <Text className="text-secondary">English</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* card-2 */}
        <View
          className="gap-3 rounded-xl p-6"
          style={{
            backgroundColor: '#fff',
            elevation: 6,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
          }}>
          <View className="flex-row items-center gap-4">
            <LockKeyhole size={25} color={'#000000'} />
            <Text className="text-sm">Security</Text>
          </View>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-4">
              <Languages size={25} color={'#000000'} />
              <Text className="text-sm">Theme</Text>
            </View>
            <TouchableOpacity>
              <Text className="text-secondary">Light mode</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* card-3 */}
        <View
          className="gap-3 rounded-xl p-6"
          style={{
            backgroundColor: '#fff',
            elevation: 6,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 6,
          }}>
          <View className="flex-row items-center gap-4">
            <LucideCircleHelp size={25} color={'#000000'} />
            <Text className="text-sm">Help & Support</Text>
          </View>

          <View className="flex-row items-center gap-4">
            <MessageSquareQuoteIcon size={25} color={'#000000'} />
            <Text className="text-sm">Contact us</Text>
          </View>

          <View className="flex-row items-center gap-4">
            <LockKeyhole size={25} color={'#000000'} />
            <Text className="text-sm">Privacy Policy</Text>
          </View>
        </View>
      </View>

      {/* logout btn */}
      <TouchableOpacity
        onPress={() => router.replace('/')}
        className="mt-6 items-center rounded-md border border-gray-300/50 bg-white px-4 py-2">
        <Text className="text-sm font-medium text-gray-700">Logout</Text>
      </TouchableOpacity>
    </Container>
  );
}
