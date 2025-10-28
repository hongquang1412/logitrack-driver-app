import { Platform, StyleSheet, View } from 'react-native';
import HomeScreen from '../features/home/screen/HomeScreen';

export default function Index() {
  return (
    <View style={{ flex: 1 }}>
      <HomeScreen />
    </View>
  );
}

const styles = StyleSheet.create({

});
