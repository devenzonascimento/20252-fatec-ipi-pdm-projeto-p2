import { Dimensions, ScrollView, View } from 'react-native';
import { PureComponent } from 'react';
import { PhotosOfTheDay } from './components/photos-of-the-day';
import { getPhotosOfTheDayService, PhotoOfTheDay } from './services/get-photo-of-the-day-service';
import { SearchSection } from './components/search-section';
import { searchPhotosService, PhotoOfSearchResult } from './services/search-photos-service';
import { PhotoGrid } from './components/photo-grid';
import { Footer } from './components/footer';

interface AppState {
  photosOfTheDay: PhotoOfTheDay[]
  searchResult: PhotoOfSearchResult[]
}

export default class App extends PureComponent {
  state: AppState = {
    photosOfTheDay: [],
    searchResult: [],
  }
  
  componentDidMount(): void {
    getPhotosOfTheDayService().then(result => {
      this.setState({
        photosOfTheDay: result
      })
    })
  }

  handleSearch = (params: { search: string; year: number }) => {
    searchPhotosService({ query: params.search, year: params.year }).then(result => {
      this.setState({
        searchResult: result
      })
    })
  }

  render() {
    const height = Dimensions.get('window').height;

    return (
      <ScrollView style={{ backgroundColor: '#18181b' }}>
        <View style={{ minHeight: height }}>
          <View style={{ padding: 16 }}>
            <PhotosOfTheDay photosOfTheDay={this.state.photosOfTheDay} />
          </View>

          <View style={{ paddingBottom: 16, paddingHorizontal: 16 }}>
            <SearchSection onSearch={this.handleSearch} />
          </View>

          <View style={{ flex: 1, paddingBottom: 16, paddingHorizontal: 16 }}>
            <PhotoGrid photos={this.state.searchResult} />
          </View>
        </View>

        <Footer />
      </ScrollView>
    );
  }
}
