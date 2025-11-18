import { FlatList, Image, Text, useWindowDimensions, View } from "react-native"
import { PhotoOfSearchResult } from "@/services/search-photos-service"

interface PhotoGridProps {
  photos: PhotoOfSearchResult[]
}

export function PhotoGrid({ photos }: PhotoGridProps) {
  const { width } = useWindowDimensions()

  const paddingHorizontal = 32

  const photosGridWidth = width - paddingHorizontal
  
  const gapBetweenPhotos = 16

  const numberOfCards = 2

  const cardWidth = (photosGridWidth - gapBetweenPhotos) / numberOfCards

  return (
    <FlatList
      numColumns={numberOfCards}
      data={photos}
      keyExtractor={({ imageUrl }) => imageUrl}
      renderItem={({ item, index }) => (
        <View
          style={{
            width: cardWidth,
            gap: 4,
            marginRight: index % 2 === 0 ? 8 : 0,
            marginLeft: index % 2 === 0 ? 0 : 8
          }}
        >
          <View
            style={{
              borderRadius: 8,
              overflow: 'hidden',
            }}
          >
            <Image
              source={{
                uri: item.imageUrl,
                width: cardWidth,
                height: cardWidth,
              }}
            />
          </View>

          <Text
            style={{
              fontFamily: 'Arial',
              fontSize: 16,
              color: '#fff',
            }}
          >
            {item.title}
          </Text>

          <Text
            style={{
              fontFamily: 'Arial',
              fontSize: 12,
              color: '#71717A',
            }}
          >
            {item.description}
          </Text>
        </View>
      )}
      ItemSeparatorComponent={() => (<View style={{ marginVertical: 8 }} />)}
      ListEmptyComponent={() => (
        <View
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 48,
          }}
        >
          <Text
            style={{
              fontFamily: 'Arial',
              fontSize: 18,
              color: '#71717A'
            }}
          >
            Nenhum resultado encontrado
          </Text>
        </View>
      )}
    />
  )
}
