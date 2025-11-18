import { Pressable, Text, TextInput, View } from "react-native";
import { useState } from "react";

const currentYear = new Date().getFullYear()

const lastFiveYears = [
  currentYear - 5,
  currentYear - 4,
  currentYear - 3,
  currentYear - 2,
  currentYear - 1,
]

interface SearchSectionProps {
  onSearch: (data: { search: string; year: number }) => void
}

export function SearchSection({ onSearch }: SearchSectionProps) {
  const [search, setSearch] = useState('')
  const [selectedYear, setSelectedYear] = useState(currentYear)

  const handleSelectYear = (year: number) => {
    setSelectedYear(year)

    if (search.length > 0) {
      onSearch({ search, year })
    }
  }

  return (
    <View style={{ gap: 16 }}>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Digite o que deseja buscar (ex: moon, earth, etc)"
        placeholderTextColor="#71717A"
        style={{
          padding: 12,
          borderWidth: 2,
          borderColor: search.length > 0 ? '#fff' : '#71717A',
          borderRadius: 12,
          fontFamily: 'Arial',
          fontSize: 14,
          color: '#fff',
        }}
      />

      <View style={{ flexDirection: 'row', gap: 8 }}>
        {lastFiveYears.map(year => (
          <Pressable
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 8,
              backgroundColor: 'transparent',
              borderWidth: 2,
              borderColor: '#fff',
              borderRadius: 12,
              opacity: year === selectedYear ? 1 : 0.5,
            }}
            onPress={() => handleSelectYear(year)}
          >
            <Text
              style={{
                fontSize: 14,
                fontWeight: year === selectedYear ? 600 : 400,
                color: '#fff',
              }}
            >
              {year}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: 8,
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: '#fff',
          borderRadius: 12,
          opacity: currentYear === selectedYear ? 1 : 0.5,
        }}
        onPress={() => handleSelectYear(currentYear)}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: currentYear === selectedYear ? 600 : 400,
            color: '#fff',
          }}
        >
          {currentYear}
        </Text>
      </Pressable>

      <Pressable
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingVertical: 12,
          backgroundColor: '#fff',
          borderRadius: 12,
          opacity: search.length > 0 ? 1 : 0.5,
        }}
        onPress={() => onSearch({ search, year: selectedYear })}
      >
        <Text style={{ fontSize: 16, fontWeight: 600, color: '#09090b' }}>
          Buscar
        </Text>
      </Pressable>
    </View>
  )
}
