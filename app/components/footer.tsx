import { AntDesign } from "@expo/vector-icons";
import { Image, Linking, Pressable, Text, View } from "react-native";

export function Footer() {
  return (
    <View
      style={{
        flexDirection: 'row',
        padding: 16,
        gap: 16,
        backgroundColor: '#27272A',
        marginTop: 'auto',
      }}
    >
      <View
        style={{
          width: 75,
          height: 75,
          borderRadius: '100%',
          overflow: 'hidden',
        }}
      >
        <Image
          source={require('@/assets/avatar.jpg')}
          style={{ width: '100%', height: '100%' }}
        />
      </View>

      <View
        style={{
          paddingVertical: 8,
          gap: 4,
        }}
      >
        <Text
          style={{
            fontFamily: 'Arial',
            fontSize: 18,
            color: '#fff',
          }}
        >
          Enzo Nascimento
        </Text>

        <View
          style={{
            flexDirection: 'row',
            gap: 16,
          }}
        >
          <Pressable
            onPress={() => Linking.openURL('https://github.com/devenzonascimento')}
          >
            <AntDesign name="github" size={32} color='#fff' />
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL('https://br.linkedin.com/in/enzo-nascimento')}
          >
            <AntDesign name="linkedin" size={32} color='#fff' />
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL('https://www.instagram.com/enzinsg_')}
          >
            <AntDesign name="instagram" size={32} color='#fff' />
          </Pressable>
        </View>
      </View>
    </View>
  )
}
