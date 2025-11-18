import { FlatList, Image, Text, View } from "react-native";
import { PhotoOfTheDay } from "@/services/get-photo-of-the-day-service";

interface PhotosOfTheDayProps {
  photosOfTheDay: PhotoOfTheDay[]
}

export function PhotosOfTheDay({ photosOfTheDay }: PhotosOfTheDayProps) {

  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: '#fff', fontFamily: 'Arial', fontSize: 16 }}>
        Fotos do dia
      </Text>

      <FlatList
        horizontal
        style={{
          height: 122,
          padding: 8,
          backgroundColor: '#27272a',
          borderRadius: 12
        }}
        data={photosOfTheDay}
        keyExtractor={({ date }) => date}
        renderItem={({ item, index }) => (
          <View
            style={{
              gap: 4,
              alignItems: 'center',
              justifyContent: 'space-between',
              marginLeft: index > 0 ? 16 : 0
            }}
          >
            <View
              style={{
                width: 90,
                height: 90,
                borderRadius: 8,
                overflow: 'hidden',
              }}
            >
              <Image style={{ height: '100%', width: '100%' }} source={{ uri: item.imageUrl }} />
            </View>

            <Text style={{ color: '#fff', fontFamily: 'Arial', fontSize: 12 }}>
              {item.date}
            </Text>
          </View>
        )}
      />
    </View>
  )
}
