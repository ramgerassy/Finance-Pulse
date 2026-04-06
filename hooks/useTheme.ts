// hooks/useTheme.ts
import { useColorScheme } from 'react-native';
import themes, { Theme } from '../theme';


export function useTheme(): Theme {
    const scheme = useColorScheme();
    return scheme === 'dark' ? themes.dark : themes.light;
}

// Usage in any component:
//
// const theme = useTheme();
//
// <View style={{
//   backgroundColor: theme.bg.card,
//   borderColor: theme.border.subtle,
//   ...theme.shadow.card,
// }}>
//   <Text style={{ color: theme.text.primary }}>AAPL</Text>
//   <Text style={{ color: theme.semantic.gain }}>+1.24%</Text>
// </View>