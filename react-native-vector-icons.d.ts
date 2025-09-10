// declare module 'react-native-vector-icons/Ionicons' {
//   import { Icon } from 'react-native-vector-icons/Icon';
//   export default class Ionicons extends Icon {}
// }
// declare module 'react-native-vector-icons/*' {
//   import { Icon } from 'react-native-vector-icons/Icon';
//   export default class IconSet extends Icon {}
// }



declare module 'react-native-vector-icons/Ionicons' {
  import * as React from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export default class Ionicons extends React.Component<IconProps> {}
}

declare module 'react-native-vector-icons/*' {
  import * as React from 'react';
  import { TextProps } from 'react-native';

  export interface IconProps extends TextProps {
    name: string;
    size?: number;
    color?: string;
  }

  export default class IconSet extends React.Component<IconProps> {}
}
