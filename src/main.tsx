import { AppRegistry } from 'react-native';
import App from './App';

// Register the app with React Native Web AppRegistry
AppRegistry.registerComponent('App', () => App);

AppRegistry.runApplication('App', {
  initialProps: {},
  rootTag: document.getElementById('root'),
});
import { Analytics } from "@vercel/analytics/react";
;