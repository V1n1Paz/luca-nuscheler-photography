
import type { FullTheme } from '../../libs/zustand/theme';



declare module 'styled-components' {
  export interface DefaultTheme extends FullTheme {}
}