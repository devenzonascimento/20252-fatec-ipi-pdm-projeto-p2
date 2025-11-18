import { View } from 'react-native';
import { PureComponent } from 'react';
import { PhotosOfTheDay } from './components/photos-of-the-day';
import { getPhotosOfTheDayService, PhotoOfTheDay } from './services/get-photo-of-the-day-service';

interface AppState {
  photosOfTheDay: PhotoOfTheDay[]
}

export default class App extends PureComponent {
  state: AppState = {
    photosOfTheDay: []
  }

  componentDidMount(): void {
    getPhotosOfTheDayService().then(result => {
      this.setState({
        photosOfTheDay: result
      })
    })
  }

  render() {
    return (
      <View style={{ backgroundColor: '#18181b' }}>
        <View style={{ padding: 16 }}>
          <PhotosOfTheDay photosOfTheDay={this.state.photosOfTheDay} />
        </View>
      </View>
    );
  }
}
