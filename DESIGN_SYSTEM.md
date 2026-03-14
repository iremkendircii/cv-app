# Design System
## Premium Recruitment Mobile App

**Version**: 1.0  
**Last Updated**: 2024  
**Platform**: Flutter / React Native  
**Accessibility**: WCAG 2.1 AA Compliant

---

## Table of Contents

1. [Color System](#1-color-system)
2. [Typography](#2-typography)
3. [Spacing & Layout](#3-spacing--layout)
4. [Buttons](#4-buttons)
5. [Cards](#5-cards)
6. [Input Fields](#6-input-fields)
7. [Filter Components](#7-filter-components)
8. [Video Preview Components](#8-video-preview-components)
9. [Animation Guidelines](#9-animation-guidelines)
10. [Component Library](#10-component-library)
11. [Best Practices](#11-best-practices)

---

## 1. Color System

### 1.1 Primary Colors

#### Light Mode
```dart
// Flutter
static const Color primaryBlue = Color(0xFF007AFF);
static const Color primaryPurple = Color(0xFF5856D6);
static const Color primaryAccent = Color(0xFF0A84FF);

// React Native
const primaryBlue = '#007AFF';
const primaryPurple = '#5856D6';
const primaryAccent = '#0A84FF';
```

#### Dark Mode
```dart
// Flutter
static const Color primaryBlueDark = Color(0xFF0A84FF);
static const Color primaryPurpleDark = Color(0xFF5E5CE6);
static const Color primaryAccentDark = Color(0xFF64D2FF);

// React Native
const primaryBlueDark = '#0A84FF';
const primaryPurpleDark = '#5E5CE6';
const primaryAccentDark = '#64D2FF';
```

**Usage:**
- Primary actions (buttons, links)
- Active states
- Brand elements
- Interactive components

---

### 1.2 Secondary Colors

#### Light Mode
```dart
// Flutter
static const Color secondaryGray = Color(0xFF8E8E93);
static const Color secondaryLightGray = Color(0xFFC7C7CC);
static const Color secondaryBackground = Color(0xFFF5F5F7);

// React Native
const secondaryGray = '#8E8E93';
const secondaryLightGray = '#C7C7CC';
const secondaryBackground = '#F5F5F7';
```

#### Dark Mode
```dart
// Flutter
static const Color secondaryGrayDark = Color(0xFF8E8E93);
static const Color secondaryLightGrayDark = Color(0xFF636366);
static const Color secondaryBackgroundDark = Color(0xFF1C1C1E);

// React Native
const secondaryGrayDark = '#8E8E93';
const secondaryLightGrayDark = '#636366';
const secondaryBackgroundDark = '#1C1C1E';
```

---

### 1.3 Semantic Colors

#### Success
```dart
// Light Mode
static const Color success = Color(0xFF34C759);
static const Color successLight = Color(0xFFD9F4E0);
static const Color successDark = Color(0xFF248A3D);

// Dark Mode
static const Color successDarkMode = Color(0xFF30D158);
static const Color successLightDark = Color(0xFF1E3A27);
```

#### Warning
```dart
// Light Mode
static const Color warning = Color(0xFFFF9500);
static const Color warningLight = Color(0xFFFFE5CC);
static const Color warningDark = Color(0xFFCC7700);

// Dark Mode
static const Color warningDarkMode = Color(0xFFFF9F0A);
static const Color warningLightDark = Color(0xFF3D2E1A);
```

#### Error
```dart
// Light Mode
static const Color error = Color(0xFFFF3B30);
static const Color errorLight = Color(0xFFFFE5E5);
static const Color errorDark = Color(0xFFCC2F26);

// Dark Mode
static const Color errorDarkMode = Color(0xFFFF453A);
static const Color errorLightDark = Color(0xFF3D1F1F);
```

#### Info
```dart
// Light Mode
static const Color info = Color(0xFF007AFF);
static const Color infoLight = Color(0xFFE5F2FF);
static const Color infoDark = Color(0xFF0051CC);

// Dark Mode
static const Color infoDarkMode = Color(0xFF0A84FF);
static const Color infoLightDark = Color(0xFF1A2A3D);
```

---

### 1.4 Neutral Colors

#### Light Mode
```dart
// Flutter
static const Color neutralBlack = Color(0xFF1D1D1F);
static const Color neutralGray900 = Color(0xFF2C2C2E);
static const Color neutralGray800 = Color(0xFF3A3A3C);
static const Color neutralGray700 = Color(0xFF48484A);
static const Color neutralGray600 = Color(0xFF636366);
static const Color neutralGray500 = Color(0xFF8E8E93);
static const Color neutralGray400 = Color(0xFFAEAEB2);
static const Color neutralGray300 = Color(0xFFC7C7CC);
static const Color neutralGray200 = Color(0xFFD1D1D6);
static const Color neutralGray100 = Color(0xFFE5E5EA);
static const Color neutralGray50 = Color(0xFFF2F2F7);
static const Color neutralWhite = Color(0xFFFFFFFF);

// Backgrounds
static const Color backgroundPrimary = Color(0xFFFFFFFF);
static const Color backgroundSecondary = Color(0xFFF5F5F7);
static const Color backgroundTertiary = Color(0xFFFAFAFA);

// Surfaces
static const Color surfacePrimary = Color(0xFFFFFFFF);
static const Color surfaceSecondary = Color(0xFFFAFAFA);
static const Color surfaceElevated = Color(0xFFFFFFFF);

// Borders
static const Color borderPrimary = Color(0xFFE5E5EA);
static const Color borderSecondary = Color(0xFFD1D1D6);
```

#### Dark Mode
```dart
// Flutter
static const Color neutralBlackDark = Color(0xFF000000);
static const Color neutralGray900Dark = Color(0xFF1C1C1E);
static const Color neutralGray800Dark = Color(0xFF2C2C2E);
static const Color neutralGray700Dark = Color(0xFF3A3A3C);
static const Color neutralGray600Dark = Color(0xFF48484A);
static const Color neutralGray500Dark = Color(0xFF636366);
static const Color neutralGray400Dark = Color(0xFF767680);
static const Color neutralGray300Dark = Color(0xFF8E8E93);
static const Color neutralGray200Dark = Color(0xFF98989D);
static const Color neutralGray100Dark = Color(0xFFAEAEB2);
static const Color neutralGray50Dark = Color(0xFFC7C7CC);
static const Color neutralWhiteDark = Color(0xFFFFFFFF);

// Backgrounds
static const Color backgroundPrimaryDark = Color(0xFF000000);
static const Color backgroundSecondaryDark = Color(0xFF1C1C1E);
static const Color backgroundTertiaryDark = Color(0xFF2C2C2E);

// Surfaces
static const Color surfacePrimaryDark = Color(0xFF1C1C1E);
static const Color surfaceSecondaryDark = Color(0xFF2C2C2E);
static const Color surfaceElevatedDark = Color(0xFF3A3A3C);

// Borders
static const Color borderPrimaryDark = Color(0xFF38383A);
static const Color borderSecondaryDark = Color(0xFF48484A);
```

---

### 1.5 Text Colors

#### Light Mode
```dart
// Flutter
static const Color textPrimary = Color(0xFF1D1D1F);
static const Color textSecondary = Color(0xFF6E6E73);
static const Color textTertiary = Color(0xFF86868B);
static const Color textDisabled = Color(0xFFC7C7CC);
static const Color textInverse = Color(0xFFFFFFFF);
static const Color textLink = Color(0xFF007AFF);
```

#### Dark Mode
```dart
// Flutter
static const Color textPrimaryDark = Color(0xFFFFFFFF);
static const Color textSecondaryDark = Color(0xFFEBEBF5); // 60% opacity
static const Color textTertiaryDark = Color(0xFFEBEBF5); // 30% opacity
static const Color textDisabledDark = Color(0xFF636366);
static const Color textInverseDark = Color(0xFF000000);
static const Color textLinkDark = Color(0xFF0A84FF);
```

**Opacity Values (Dark Mode):**
- Secondary text: 60% opacity on `#EBEBF5`
- Tertiary text: 30% opacity on `#EBEBF5`

---

### 1.6 Gradient System

#### Primary Gradients
```dart
// Flutter
static const LinearGradient primaryGradient = LinearGradient(
  begin: Alignment.topLeft,
  end: Alignment.bottomRight,
  colors: [Color(0xFF007AFF), Color(0xFF5856D6)],
);

static const LinearGradient primaryGradientDark = LinearGradient(
  begin: Alignment.topLeft,
  end: Alignment.bottomRight,
  colors: [Color(0xFF0A84FF), Color(0xFF5E5CE6)],
);

// React Native
const primaryGradient = ['#007AFF', '#5856D6'];
const primaryGradientDark = ['#0A84FF', '#5E5CE6'];
```

#### Background Gradients
```dart
// Flutter
static const LinearGradient backgroundGradient = LinearGradient(
  begin: Alignment.topCenter,
  end: Alignment.bottomCenter,
  colors: [
    Color(0xFFFFFFFF),
    Color(0xFFF5F5F7),
  ],
);

static const LinearGradient backgroundGradientDark = LinearGradient(
  begin: Alignment.topCenter,
  end: Alignment.bottomCenter,
  colors: [
    Color(0xFF000000),
    Color(0xFF1C1C1E),
  ],
);
```

#### Glassmorphism Gradients
```dart
// Flutter
static const LinearGradient glassmorphismLight = LinearGradient(
  begin: Alignment.topLeft,
  end: Alignment.bottomRight,
  colors: [
    Color(0x40FFFFFF), // 25% opacity
    Color(0x20FFFFFF), // 12.5% opacity
  ],
);

static const LinearGradient glassmorphismDark = LinearGradient(
  begin: Alignment.topLeft,
  end: Alignment.bottomRight,
  colors: [
    Color(0x40FFFFFF), // 25% opacity
    Color(0x20FFFFFF), // 12.5% opacity
  ],
);
```

**Usage:**
- Hero sections
- Button backgrounds
- Card accents
- Overlay effects

---

### 1.7 Color Tokens (Design Tokens)

```dart
// Flutter - Color Tokens
class AppColors {
  // Primary
  static Color get primary => isDarkMode ? primaryBlueDark : primaryBlue;
  static Color get primaryAccent => isDarkMode ? primaryAccentDark : primaryAccent;
  
  // Background
  static Color get background => isDarkMode ? backgroundPrimaryDark : backgroundPrimary;
  static Color get surface => isDarkMode ? surfacePrimaryDark : surfacePrimary;
  
  // Text
  static Color get textPrimary => isDarkMode ? textPrimaryDark : textPrimary;
  static Color get textSecondary => isDarkMode ? textSecondaryDark : textSecondary;
  
  // Semantic
  static Color get success => isDarkMode ? successDarkMode : success;
  static Color get error => isDarkMode ? errorDarkMode : error;
  
  // Border
  static Color get border => isDarkMode ? borderPrimaryDark : borderPrimary;
}
```

```typescript
// React Native - Color Tokens
export const colors = {
  light: {
    primary: '#007AFF',
    background: '#FFFFFF',
    text: '#1D1D1F',
    // ... all light colors
  },
  dark: {
    primary: '#0A84FF',
    background: '#000000',
    text: '#FFFFFF',
    // ... all dark colors
  },
};

export const getColor = (key: string) => {
  const theme = useColorScheme();
  return colors[theme][key];
};
```

---

## 2. Typography

### 2.1 Font Families

```dart
// Flutter
class AppFonts {
  static const String primary = 'SF Pro Display'; // iOS
  static const String secondary = 'SF Pro Text'; // iOS body
  static const String fallback = 'Roboto'; // Android fallback
  static const String mono = 'SF Mono'; // Code/numbers
}
```

```typescript
// React Native
export const fonts = {
  primary: Platform.select({
    ios: 'SF Pro Display',
    android: 'Roboto',
    default: 'System',
  }),
  body: Platform.select({
    ios: 'SF Pro Text',
    android: 'Roboto',
    default: 'System',
  }),
  mono: Platform.select({
    ios: 'SF Mono',
    android: 'Roboto Mono',
    default: 'monospace',
  }),
};
```

---

### 2.2 Type Scale

#### Headings
```dart
// Flutter
class AppTextStyles {
  // H1 - Large Display
  static const TextStyle h1 = TextStyle(
    fontSize: 34,
    fontWeight: FontWeight.bold,
    letterSpacing: -0.5,
    height: 1.2,
  );
  
  // H2 - Display
  static const TextStyle h2 = TextStyle(
    fontSize: 28,
    fontWeight: FontWeight.bold,
    letterSpacing: -0.3,
    height: 1.2,
  );
  
  // H3 - Title
  static const TextStyle h3 = TextStyle(
    fontSize: 22,
    fontWeight: FontWeight.w600, // Semibold
    letterSpacing: 0,
    height: 1.3,
  );
  
  // H4 - Subtitle
  static const TextStyle h4 = TextStyle(
    fontSize: 20,
    fontWeight: FontWeight.w600,
    letterSpacing: 0,
    height: 1.3,
  );
}
```

```typescript
// React Native
export const typography = {
  h1: {
    fontSize: 34,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
    lineHeight: 40.8, // 34 * 1.2
  },
  h2: {
    fontSize: 28,
    fontWeight: '700' as const,
    letterSpacing: -0.3,
    lineHeight: 33.6, // 28 * 1.2
  },
  h3: {
    fontSize: 22,
    fontWeight: '600' as const,
    letterSpacing: 0,
    lineHeight: 28.6, // 22 * 1.3
  },
  h4: {
    fontSize: 20,
    fontWeight: '600' as const,
    letterSpacing: 0,
    lineHeight: 26, // 20 * 1.3
  },
};
```

#### Body Text
```dart
// Flutter
  // Body Large
  static const TextStyle bodyLarge = TextStyle(
    fontSize: 17,
    fontWeight: FontWeight.w400,
    letterSpacing: -0.2,
    height: 1.47,
  );
  
  // Body Medium
  static const TextStyle bodyMedium = TextStyle(
    fontSize: 15,
    fontWeight: FontWeight.w400,
    letterSpacing: -0.1,
    height: 1.47,
  );
  
  // Body Small
  static const TextStyle bodySmall = TextStyle(
    fontSize: 13,
    fontWeight: FontWeight.w400,
    letterSpacing: 0,
    height: 1.38,
  );
```

```typescript
// React Native
  bodyLarge: {
    fontSize: 17,
    fontWeight: '400' as const,
    letterSpacing: -0.2,
    lineHeight: 25, // 17 * 1.47
  },
  bodyMedium: {
    fontSize: 15,
    fontWeight: '400' as const,
    letterSpacing: -0.1,
    lineHeight: 22, // 15 * 1.47
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 18, // 13 * 1.38
  },
```

#### Labels & Captions
```dart
// Flutter
  // Label
  static const TextStyle label = TextStyle(
    fontSize: 15,
    fontWeight: FontWeight.w600,
    letterSpacing: -0.1,
    height: 1.33,
  );
  
  // Caption
  static const TextStyle caption = TextStyle(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    letterSpacing: 0,
    height: 1.33,
  );
  
  // Overline
  static const TextStyle overline = TextStyle(
    fontSize: 10,
    fontWeight: FontWeight.w600,
    letterSpacing: 0.5,
    height: 1.2,
    textTransform: TextTransform.uppercase,
  );
```

```typescript
// React Native
  label: {
    fontSize: 15,
    fontWeight: '600' as const,
    letterSpacing: -0.1,
    lineHeight: 20, // 15 * 1.33
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 16, // 12 * 1.33
  },
  overline: {
    fontSize: 10,
    fontWeight: '600' as const,
    letterSpacing: 0.5,
    lineHeight: 12, // 10 * 1.2
    textTransform: 'uppercase' as const,
  },
```

---

### 2.3 Typography Variants

```dart
// Flutter - Complete Text Style System
class AppTextStyles {
  // Headings with color
  static TextStyle h1(Color color) => h1.copyWith(color: color);
  static TextStyle h2(Color color) => h2.copyWith(color: color);
  static TextStyle h3(Color color) => h3.copyWith(color: color);
  static TextStyle h4(Color color) => h4.copyWith(color: color);
  
  // Body with color
  static TextStyle bodyLarge(Color color) => bodyLarge.copyWith(color: color);
  static TextStyle bodyMedium(Color color) => bodyMedium.copyWith(color: color);
  static TextStyle bodySmall(Color color) => bodySmall.copyWith(color: color);
  
  // Semantic variants
  static TextStyle link(Color color) => bodyMedium.copyWith(
    color: color,
    decoration: TextDecoration.underline,
  );
  
  static TextStyle button(Color color) => label.copyWith(color: color);
}
```

```typescript
// React Native - Typography Helper
export const createTextStyle = (
  variant: keyof typeof typography,
  color: string
) => ({
  ...typography[variant],
  color,
});

export const textStyles = {
  h1: (color: string) => createTextStyle('h1', color),
  h2: (color: string) => createTextStyle('h2', color),
  body: (color: string) => createTextStyle('bodyMedium', color),
  link: (color: string) => ({
    ...typography.bodyMedium,
    color,
    textDecorationLine: 'underline' as const,
  }),
};
```

---

### 2.4 Dynamic Type Support

```dart
// Flutter - Support System Font Scaling
class AppTextStyles {
  static TextStyle scaled(TextStyle base, BuildContext context) {
    final scale = MediaQuery.of(context).textScaleFactor.clamp(1.0, 1.5);
    return base.copyWith(fontSize: base.fontSize! * scale);
  }
}
```

```typescript
// React Native - Support System Font Scaling
import { PixelRatio } from 'react-native';

export const scaleFont = (size: number): number => {
  const scale = PixelRatio.getFontScale();
  return Math.max(size * Math.min(scale, 1.5), size);
};
```

---

## 3. Spacing & Layout

### 3.1 Spacing Scale

```dart
// Flutter - Spacing System
class AppSpacing {
  static const double xs = 4.0;
  static const double sm = 8.0;
  static const double md = 16.0;
  static const double lg = 24.0;
  static const double xl = 32.0;
  static const double xxl = 48.0;
  static const double xxxl = 64.0;
}
```

```typescript
// React Native - Spacing System
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;
```

**Usage Guidelines:**
- **XS (4px)**: Tight spacing, icon padding
- **SM (8px)**: Element gaps, small padding
- **MD (16px)**: Standard padding, card padding
- **LG (24px)**: Section spacing, large gaps
- **XL (32px)**: Screen margins, major sections
- **XXL (48px)**: Large sections, hero spacing
- **XXXL (64px)**: Maximum spacing, full-screen sections

---

### 3.2 Layout Grid

```dart
// Flutter - Layout Constants
class AppLayout {
  // Screen Margins
  static const double screenHorizontalPadding = 16.0;
  static const double screenVerticalPadding = 24.0;
  
  // Card Padding
  static const double cardPadding = 16.0;
  static const double cardPaddingLarge = 20.0;
  
  // Section Spacing
  static const double sectionSpacing = 24.0;
  static const double sectionSpacingLarge = 32.0;
  
  // Element Gaps
  static const double elementGap = 8.0;
  static const double elementGapLarge = 16.0;
}
```

```typescript
// React Native - Layout Constants
export const layout = {
  screenPadding: {
    horizontal: 16,
    vertical: 24,
  },
  cardPadding: {
    standard: 16,
    large: 20,
  },
  sectionSpacing: {
    standard: 24,
    large: 32,
  },
  elementGap: {
    standard: 8,
    large: 16,
  },
} as const;
```

---

### 3.3 Breakpoints

```dart
// Flutter - Responsive Breakpoints
class AppBreakpoints {
  static const double mobile = 0;
  static const double tablet = 600;
  static const double desktop = 1024;
  
  static bool isTablet(BuildContext context) {
    return MediaQuery.of(context).size.width >= tablet;
  }
  
  static bool isDesktop(BuildContext context) {
    return MediaQuery.of(context).size.width >= desktop;
  }
}
```

```typescript
// React Native - Device Detection
import { Dimensions } from 'react-native';

export const breakpoints = {
  mobile: 0,
  tablet: 600,
  desktop: 1024,
};

export const isTablet = () => {
  const { width } = Dimensions.get('window');
  return width >= breakpoints.tablet;
};
```

---

### 3.4 Safe Area Handling

```dart
// Flutter - Safe Area
class AppSafeArea {
  static EdgeInsets getScreenPadding(BuildContext context) {
    final mediaQuery = MediaQuery.of(context);
    return EdgeInsets.only(
      top: mediaQuery.padding.top,
      bottom: mediaQuery.padding.bottom,
      left: mediaQuery.padding.left,
      right: mediaQuery.padding.right,
    );
  }
}
```

```typescript
// React Native - Safe Area
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const useScreenPadding = () => {
  const insets = useSafeAreaInsets();
  return {
    top: insets.top,
    bottom: insets.bottom,
    left: insets.left,
    right: insets.right,
  };
};
```

---

## 4. Buttons

### 4.1 Button Sizes

```dart
// Flutter - Button Sizes
enum ButtonSize {
  small(height: 36, padding: 12, fontSize: 13),
  medium(height: 44, padding: 16, fontSize: 15),
  large(height: 50, padding: 20, fontSize: 17);
  
  final double height;
  final double padding;
  final double fontSize;
  
  const ButtonSize({
    required this.height,
    required this.padding,
    required this.fontSize,
  });
}
```

```typescript
// React Native - Button Sizes
export const buttonSizes = {
  small: {
    height: 36,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  medium: {
    height: 44,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  large: {
    height: 50,
    paddingHorizontal: 20,
    fontSize: 17,
  },
} as const;
```

---

### 4.2 Button Variants

#### Primary Button
```dart
// Flutter
class PrimaryButton extends StatelessWidget {
  final String label;
  final VoidCallback? onPressed;
  final ButtonSize size;
  final bool isLoading;
  final bool isFullWidth;
  
  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: isLoading ? null : onPressed,
      style: ElevatedButton.styleFrom(
        backgroundColor: AppColors.primary,
        foregroundColor: AppColors.textInverse,
        minimumSize: Size(
          isFullWidth ? double.infinity : 0,
          size.height,
        ),
        padding: EdgeInsets.symmetric(horizontal: size.padding),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
        elevation: 0,
      ),
      child: isLoading
          ? SizedBox(
              width: 20,
              height: 20,
              child: CircularProgressIndicator(
                strokeWidth: 2,
                valueColor: AlwaysStoppedAnimation<Color>(
                  AppColors.textInverse,
                ),
              ),
            )
          : Text(
              label,
              style: AppTextStyles.label(AppColors.textInverse),
            ),
    );
  }
}
```

```typescript
// React Native
import { TouchableOpacity, ActivityIndicator } from 'react-native';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  fullWidth?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  label,
  onPress,
  size = 'medium',
  isLoading = false,
  fullWidth = false,
}) => {
  const sizeConfig = buttonSizes[size];
  
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLoading}
      style={{
        backgroundColor: colors.primary,
        height: sizeConfig.height,
        paddingHorizontal: sizeConfig.paddingHorizontal,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        width: fullWidth ? '100%' : undefined,
        opacity: isLoading ? 0.6 : 1,
      }}
    >
      {isLoading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text
          style={{
            ...typography.label,
            color: '#FFFFFF',
            fontSize: sizeConfig.fontSize,
          }}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};
```

#### Secondary Button
```dart
// Flutter
class SecondaryButton extends StatelessWidget {
  // Similar structure, different styling
  @override
  Widget build(BuildContext context) {
    return OutlinedButton(
      onPressed: onPressed,
      style: OutlinedButton.styleFrom(
        foregroundColor: AppColors.primary,
        side: BorderSide(color: AppColors.primary, width: 1.5),
        minimumSize: Size(double.infinity, size.height),
        padding: EdgeInsets.symmetric(horizontal: size.padding),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
      ),
      child: Text(label, style: AppTextStyles.label(AppColors.primary)),
    );
  }
}
```

#### Tertiary Button
```dart
// Flutter
class TertiaryButton extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return TextButton(
      onPressed: onPressed,
      style: TextButton.styleFrom(
        foregroundColor: AppColors.primary,
        minimumSize: Size(0, size.height),
        padding: EdgeInsets.symmetric(horizontal: size.padding),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
      ),
      child: Text(label, style: AppTextStyles.label(AppColors.primary)),
    );
  }
}
```

#### Icon Button
```dart
// Flutter
class IconButton extends StatelessWidget {
  final IconData icon;
  final VoidCallback? onPressed;
  final double size;
  
  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onPressed,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          width: size,
          height: size,
          decoration: BoxDecoration(
            color: AppColors.surfaceSecondary,
            borderRadius: BorderRadius.circular(12),
          ),
          child: Icon(icon, size: 20, color: AppColors.textPrimary),
        ),
      ),
    );
  }
}
```

---

### 4.3 Button States

```dart
// Flutter - Button State Management
enum ButtonState {
  enabled,
  disabled,
  loading,
  pressed,
}

// State styling
static ButtonStyle getButtonStyle(ButtonState state) {
  switch (state) {
    case ButtonState.enabled:
      return normalStyle;
    case ButtonState.disabled:
      return disabledStyle.copyWith(
        backgroundColor: MaterialStateProperty.all(
          AppColors.neutralGray200,
        ),
      );
    case ButtonState.loading:
      return normalStyle.copyWith(
        backgroundColor: MaterialStateProperty.all(
          AppColors.primary.withOpacity(0.7),
        ),
      );
    case ButtonState.pressed:
      return normalStyle.copyWith(
        backgroundColor: MaterialStateProperty.all(
          AppColors.primaryDark,
        ),
      );
  }
}
```

---

## 5. Cards

### 5.1 Card Variants

#### Standard Card
```dart
// Flutter
class StandardCard extends StatelessWidget {
  final Widget child;
  final EdgeInsets? padding;
  final VoidCallback? onTap;
  final double? elevation;
  
  @override
  Widget build(BuildContext context) {
    return Material(
      color: AppColors.surfacePrimary,
      borderRadius: BorderRadius.circular(12),
      elevation: elevation ?? 0,
      shadowColor: AppColors.neutralBlack.withOpacity(0.1),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: padding ?? EdgeInsets.all(AppSpacing.md),
          decoration: BoxDecoration(
            color: AppColors.surfacePrimary,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(
              color: AppColors.borderPrimary,
              width: 1,
            ),
          ),
          child: child,
        ),
      ),
    );
  }
}
```

```typescript
// React Native
import { View, TouchableOpacity } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  padding?: number;
  onPress?: () => void;
  elevation?: number;
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = spacing.md,
  onPress,
  elevation = 0,
}) => {
  const CardContent = (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding,
        borderWidth: 1,
        borderColor: colors.border,
        ...(elevation > 0 && {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: elevation },
          shadowOpacity: 0.1,
          shadowRadius: elevation * 2,
          elevation: elevation,
        }),
      }}
    >
      {children}
    </View>
  );
  
  return onPress ? (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      {CardContent}
    </TouchableOpacity>
  ) : (
    CardContent
  );
};
```

#### Elevated Card
```dart
// Flutter
class ElevatedCard extends StandardCard {
  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: AppColors.neutralBlack.withOpacity(0.1),
            blurRadius: 8,
            offset: Offset(0, 4),
          ),
        ],
      ),
      child: super.build(context),
    );
  }
}
```

#### Glassmorphic Card
```dart
// Flutter
class GlassmorphicCard extends StatelessWidget {
  final Widget child;
  final double blur;
  
  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(16),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: blur, sigmaY: blur),
        child: Container(
          padding: EdgeInsets.all(AppSpacing.md),
          decoration: BoxDecoration(
            gradient: AppGradients.glassmorphismLight,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: AppColors.borderPrimary.withOpacity(0.3),
              width: 1,
            ),
          ),
          child: child,
        ),
      ),
    );
  }
}
```

---

### 5.2 Job Card Component

```dart
// Flutter - Job Card
class JobCard extends StatelessWidget {
  final Job job;
  final VoidCallback? onTap;
  final bool isSaved;
  final VoidCallback? onSave;
  
  @override
  Widget build(BuildContext context) {
    return StandardCard(
      onTap: onTap,
      padding: EdgeInsets.all(AppSpacing.md),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              CircleAvatar(
                radius: 24,
                backgroundImage: NetworkImage(job.companyLogo),
              ),
              SizedBox(width: AppSpacing.md),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      job.title,
                      style: AppTextStyles.h4(AppColors.textPrimary),
                    ),
                    SizedBox(height: AppSpacing.xs),
                    Text(
                      job.companyName,
                      style: AppTextStyles.bodyMedium(AppColors.textSecondary),
                    ),
                  ],
                ),
              ),
              IconButton(
                icon: Icon(
                  isSaved ? Icons.bookmark : Icons.bookmark_border,
                  color: isSaved ? AppColors.primary : AppColors.textTertiary,
                ),
                onPressed: onSave,
              ),
            ],
          ),
          SizedBox(height: AppSpacing.md),
          Row(
            children: [
              _buildBadge(job.location, Icons.location_on),
              SizedBox(width: AppSpacing.sm),
              _buildBadge(job.type, Icons.work),
              if (job.salary != null) ...[
                SizedBox(width: AppSpacing.sm),
                _buildBadge(job.salary!, Icons.attach_money),
              ],
            ],
          ),
          if (job.videoThumbnail != null) ...[
            SizedBox(height: AppSpacing.md),
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.network(
                job.videoThumbnail!,
                height: 120,
                width: double.infinity,
                fit: BoxFit.cover,
              ),
            ),
          ],
        ],
      ),
    );
  }
  
  Widget _buildBadge(String text, IconData icon) {
    return Container(
      padding: EdgeInsets.symmetric(
        horizontal: AppSpacing.sm,
        vertical: AppSpacing.xs,
      ),
      decoration: BoxDecoration(
        color: AppColors.backgroundSecondary,
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: AppColors.textSecondary),
          SizedBox(width: AppSpacing.xs),
          Text(
            text,
            style: AppTextStyles.caption(AppColors.textSecondary),
          ),
        ],
      ),
    );
  }
}
```

---

## 6. Input Fields

### 6.1 Text Input

```dart
// Flutter - Text Input Component
class AppTextInput extends StatefulWidget {
  final String? label;
  final String? hint;
  final String? error;
  final TextEditingController? controller;
  final TextInputType? keyboardType;
  final bool obscureText;
  final bool enabled;
  final int? maxLines;
  final ValueChanged<String>? onChanged;
  final String? Function(String?)? validator;
  
  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (label != null) ...[
          Text(
            label!,
            style: AppTextStyles.label(AppColors.textPrimary),
          ),
          SizedBox(height: AppSpacing.xs),
        ],
        TextFormField(
          controller: controller,
          keyboardType: keyboardType,
          obscureText: obscureText,
          enabled: enabled,
          maxLines: maxLines ?? 1,
          onChanged: onChanged,
          validator: validator,
          style: AppTextStyles.bodyMedium(AppColors.textPrimary),
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: AppTextStyles.bodyMedium(AppColors.textTertiary),
            filled: true,
            fillColor: AppColors.surfaceSecondary,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(
                color: AppColors.borderPrimary,
                width: 1,
              ),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(
                color: AppColors.borderPrimary,
                width: 1,
              ),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(
                color: AppColors.primary,
                width: 2,
              ),
            ),
            errorBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(
                color: AppColors.error,
                width: 1,
              ),
            ),
            contentPadding: EdgeInsets.symmetric(
              horizontal: AppSpacing.md,
              vertical: AppSpacing.md,
            ),
          ),
        ),
        if (error != null) ...[
          SizedBox(height: AppSpacing.xs),
          Text(
            error!,
            style: AppTextStyles.caption(AppColors.error),
          ),
        ],
      ],
    );
  }
}
```

```typescript
// React Native - Text Input Component
import { TextInput, View, Text } from 'react-native';

interface TextInputProps {
  label?: string;
  placeholder?: string;
  error?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  multiline?: boolean;
  editable?: boolean;
}

export const AppTextInput: React.FC<TextInputProps> = ({
  label,
  placeholder,
  error,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  multiline = false,
  editable = true,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <View>
      {label && (
        <Text style={[typography.label, { color: colors.text }]}>
          {label}
        </Text>
      )}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        editable={editable}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={{
          ...typography.bodyMedium,
          color: colors.text,
          backgroundColor: colors.surfaceSecondary,
          borderWidth: isFocused ? 2 : 1,
          borderColor: error
            ? colors.error
            : isFocused
            ? colors.primary
            : colors.border,
          borderRadius: 12,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.md,
          minHeight: multiline ? 100 : 44,
          textAlignVertical: multiline ? 'top' : 'center',
        }}
      />
      {error && (
        <Text style={[typography.caption, { color: colors.error }]}>
          {error}
        </Text>
      )}
    </View>
  );
};
```

---

### 6.2 Search Input

```dart
// Flutter - Search Input
class SearchInput extends StatelessWidget {
  final String? hint;
  final ValueChanged<String>? onChanged;
  final VoidCallback? onClear;
  
  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.surfaceSecondary,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: AppColors.borderPrimary,
          width: 1,
        ),
      ),
      child: TextField(
        onChanged: onChanged,
        style: AppTextStyles.bodyMedium(AppColors.textPrimary),
        decoration: InputDecoration(
          hintText: hint ?? 'Search...',
          hintStyle: AppTextStyles.bodyMedium(AppColors.textTertiary),
          prefixIcon: Icon(Icons.search, color: AppColors.textTertiary),
          suffixIcon: onClear != null
              ? IconButton(
                  icon: Icon(Icons.clear, color: AppColors.textTertiary),
                  onPressed: onClear,
                )
              : null,
          border: InputBorder.none,
          contentPadding: EdgeInsets.symmetric(
            horizontal: AppSpacing.md,
            vertical: AppSpacing.md,
          ),
        ),
      ),
    );
  }
}
```

---

### 6.3 Select/Dropdown

```dart
// Flutter - Select Input
class AppSelect<T> extends StatelessWidget {
  final String? label;
  final String? hint;
  final T? value;
  final List<DropdownMenuItem<T>> items;
  final ValueChanged<T?>? onChanged;
  final String? error;
  
  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (label != null) ...[
          Text(
            label!,
            style: AppTextStyles.label(AppColors.textPrimary),
          ),
          SizedBox(height: AppSpacing.xs),
        ],
        DropdownButtonFormField<T>(
          value: value,
          items: items,
          onChanged: onChanged,
          decoration: InputDecoration(
            hintText: hint,
            filled: true,
            fillColor: AppColors.surfaceSecondary,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(color: AppColors.borderPrimary),
            ),
            contentPadding: EdgeInsets.symmetric(
              horizontal: AppSpacing.md,
              vertical: AppSpacing.md,
            ),
          ),
          style: AppTextStyles.bodyMedium(AppColors.textPrimary),
        ),
        if (error != null) ...[
          SizedBox(height: AppSpacing.xs),
          Text(
            error!,
            style: AppTextStyles.caption(AppColors.error),
          ),
        ],
      ],
    );
  }
}
```

---

## 7. Filter Components

### 7.1 Filter Chips

```dart
// Flutter - Filter Chip
class FilterChip extends StatelessWidget {
  final String label;
  final bool isSelected;
  final VoidCallback onTap;
  final IconData? icon;
  
  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: EdgeInsets.symmetric(
          horizontal: AppSpacing.md,
          vertical: AppSpacing.sm,
        ),
        decoration: BoxDecoration(
          color: isSelected
              ? AppColors.primary
              : AppColors.surfaceSecondary,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(
            color: isSelected
                ? AppColors.primary
                : AppColors.borderPrimary,
            width: 1,
          ),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (icon != null) ...[
              Icon(
                icon,
                size: 16,
                color: isSelected
                    ? AppColors.textInverse
                    : AppColors.textSecondary,
              ),
              SizedBox(width: AppSpacing.xs),
            ],
            Text(
              label,
              style: AppTextStyles.bodySmall(
                isSelected
                    ? AppColors.textInverse
                    : AppColors.textPrimary,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
```

```typescript
// React Native - Filter Chip
import { TouchableOpacity, Text } from 'react-native';

interface FilterChipProps {
  label: string;
  isSelected: boolean;
  onPress: () => void;
  icon?: string;
}

export const FilterChip: React.FC<FilterChipProps> = ({
  label,
  isSelected,
  onPress,
  icon,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        backgroundColor: isSelected ? colors.primary : colors.surfaceSecondary,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: isSelected ? colors.primary : colors.border,
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      {icon && (
        <Icon
          name={icon}
          size={16}
          color={isSelected ? '#FFFFFF' : colors.textSecondary}
        />
      )}
      <Text
        style={{
          ...typography.bodySmall,
          color: isSelected ? '#FFFFFF' : colors.text,
          marginLeft: icon ? spacing.xs : 0,
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};
```

---

### 7.2 Filter Bottom Sheet

```dart
// Flutter - Filter Bottom Sheet
class FilterBottomSheet extends StatelessWidget {
  final List<FilterOption> filters;
  final Function(Map<String, dynamic>) onApply;
  final Function() onReset;
  
  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.surfacePrimary,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Handle
          Container(
            margin: EdgeInsets.only(top: AppSpacing.md),
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: AppColors.borderSecondary,
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          // Header
          Padding(
            padding: EdgeInsets.all(AppSpacing.md),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                TextButton(
                  onPressed: onReset,
                  child: Text(
                    'Reset',
                    style: AppTextStyles.label(AppColors.primary),
                  ),
                ),
                Text(
                  'Filters',
                  style: AppTextStyles.h3(AppColors.textPrimary),
                ),
                TextButton(
                  onPressed: () => onApply(_getFilterValues()),
                  child: Text(
                    'Apply',
                    style: AppTextStyles.label(AppColors.primary),
                  ),
                ),
              ],
            ),
          ),
          // Filter Content
          Flexible(
            child: ListView.builder(
              shrinkWrap: true,
              padding: EdgeInsets.all(AppSpacing.md),
              itemCount: filters.length,
              itemBuilder: (context, index) {
                return _buildFilterSection(filters[index]);
              },
            ),
          ),
        ],
      ),
    );
  }
}
```

---

### 7.3 Range Slider (Salary Filter)

```dart
// Flutter - Range Slider
class SalaryRangeSlider extends StatefulWidget {
  final RangeValues initialValues;
  final ValueChanged<RangeValues>? onChanged;
  
  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        RangeSlider(
          values: _values,
          min: 0,
          max: 200000,
          divisions: 200,
          labels: RangeLabels(
            '\$${_values.start.toInt().toString()}',
            '\$${_values.end.toInt().toString()}',
          ),
          onChanged: (values) {
            setState(() => _values = values);
            onChanged?.call(values);
          },
          activeColor: AppColors.primary,
          inactiveColor: AppColors.borderPrimary,
        ),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              '\$${_values.start.toInt()}',
              style: AppTextStyles.bodyMedium(AppColors.textPrimary),
            ),
            Text(
              '\$${_values.end.toInt()}',
              style: AppTextStyles.bodyMedium(AppColors.textPrimary),
            ),
          ],
        ),
      ],
    );
  }
}
```

---

## 8. Video Preview Components

### 8.1 Video Thumbnail

```dart
// Flutter - Video Thumbnail
class VideoThumbnail extends StatelessWidget {
  final String? thumbnailUrl;
  final String? videoUrl;
  final double? width;
  final double? height;
  final VoidCallback? onTap;
  final Duration? duration;
  
  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Stack(
        children: [
          ClipRRect(
            borderRadius: BorderRadius.circular(12),
            child: thumbnailUrl != null
                ? Image.network(
                    thumbnailUrl!,
                    width: width,
                    height: height,
                    fit: BoxFit.cover,
                  )
                : Container(
                    width: width,
                    height: height,
                    color: AppColors.surfaceSecondary,
                    child: Icon(
                      Icons.videocam,
                      color: AppColors.textTertiary,
                    ),
                  ),
          ),
          // Play Button Overlay
          Positioned.fill(
            child: Container(
              decoration: BoxDecoration(
                color: AppColors.neutralBlack.withOpacity(0.3),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Center(
                child: Container(
                  padding: EdgeInsets.all(AppSpacing.md),
                  decoration: BoxDecoration(
                    color: AppColors.primary.withOpacity(0.9),
                    shape: BoxShape.circle,
                  ),
                  child: Icon(
                    Icons.play_arrow,
                    color: AppColors.textInverse,
                    size: 24,
                  ),
                ),
              ),
            ),
          ),
          // Duration Badge
          if (duration != null)
            Positioned(
              bottom: AppSpacing.sm,
              right: AppSpacing.sm,
              child: Container(
                padding: EdgeInsets.symmetric(
                  horizontal: AppSpacing.sm,
                  vertical: AppSpacing.xs,
                ),
                decoration: BoxDecoration(
                  color: AppColors.neutralBlack.withOpacity(0.7),
                  borderRadius: BorderRadius.circular(6),
                ),
                child: Text(
                  _formatDuration(duration!),
                  style: AppTextStyles.caption(AppColors.textInverse),
                ),
              ),
            ),
        ],
      ),
    );
  }
  
  String _formatDuration(Duration duration) {
    final minutes = duration.inMinutes;
    final seconds = duration.inSeconds % 60;
    return '${minutes}:${seconds.toString().padLeft(2, '0')}';
  }
}
```

```typescript
// React Native - Video Thumbnail
import { Image, TouchableOpacity, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface VideoThumbnailProps {
  thumbnailUrl?: string;
  onPress: () => void;
  duration?: number; // in seconds
  width?: number;
  height?: number;
}

export const VideoThumbnail: React.FC<VideoThumbnailProps> = ({
  thumbnailUrl,
  onPress,
  duration,
  width = '100%',
  height = 200,
}) => {
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View
        style={{
          width,
          height,
          borderRadius: 12,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {thumbnailUrl ? (
          <Image
            source={{ uri: thumbnailUrl }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        ) : (
          <View
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: colors.surfaceSecondary,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Ionicons name="videocam" size={32} color={colors.textTertiary} />
          </View>
        )}
        
        {/* Play Overlay */}
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: colors.primary + 'E6', // 90% opacity
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Ionicons name="play" size={24} color="#FFFFFF" />
          </View>
        </View>
        
        {/* Duration Badge */}
        {duration && (
          <View
            style={{
              position: 'absolute',
              bottom: spacing.sm,
              right: spacing.sm,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              paddingHorizontal: spacing.sm,
              paddingVertical: spacing.xs,
              borderRadius: 6,
            }}
          >
            <Text style={[typography.caption, { color: '#FFFFFF' }]}>
              {formatDuration(duration)}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
```

---

### 8.2 Video Player Controls

```dart
// Flutter - Video Player Controls
class VideoPlayerControls extends StatelessWidget {
  final bool isPlaying;
  final Duration position;
  final Duration duration;
  final ValueChanged<double> onSeek;
  final VoidCallback onPlayPause;
  final VoidCallback? onFullscreen;
  
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.all(AppSpacing.md),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            Colors.transparent,
            AppColors.neutralBlack.withOpacity(0.7),
          ],
        ),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Progress Bar
          SliderTheme(
            data: SliderTheme.of(context).copyWith(
              activeTrackColor: AppColors.primary,
              inactiveTrackColor: AppColors.textTertiary.withOpacity(0.3),
              thumbColor: AppColors.primary,
              thumbShape: RoundSliderThumbShape(enabledThumbRadius: 6),
              trackHeight: 2,
            ),
            child: Slider(
              value: position.inMilliseconds.toDouble(),
              min: 0,
              max: duration.inMilliseconds.toDouble(),
              onChanged: onSeek,
            ),
          ),
          // Controls Row
          Row(
            children: [
              IconButton(
                icon: Icon(
                  isPlaying ? Icons.pause : Icons.play_arrow,
                  color: AppColors.textInverse,
                ),
                onPressed: onPlayPause,
              ),
              SizedBox(width: AppSpacing.sm),
              Text(
                '${_formatTime(position)} / ${_formatTime(duration)}',
                style: AppTextStyles.caption(AppColors.textInverse),
              ),
              Spacer(),
              if (onFullscreen != null)
                IconButton(
                  icon: Icon(Icons.fullscreen, color: AppColors.textInverse),
                  onPressed: onFullscreen,
                ),
            ],
          ),
        ],
      ),
    );
  }
  
  String _formatTime(Duration duration) {
    final minutes = duration.inMinutes;
    final seconds = duration.inSeconds % 60;
    return '${minutes}:${seconds.toString().padLeft(2, '0')}';
  }
}
```

---

### 8.3 Video Recording Interface

```dart
// Flutter - Video Recording Interface
class VideoRecordingInterface extends StatefulWidget {
  final Function(String videoPath) onVideoRecorded;
  final int maxDuration; // in seconds
  
  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        // Camera Preview
        CameraPreview(_controller),
        // Overlay
        Positioned.fill(
          child: Column(
            children: [
              // Top Controls
              SafeArea(
                child: Padding(
                  padding: EdgeInsets.all(AppSpacing.md),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      IconButton(
                        icon: Icon(Icons.close, color: AppColors.textInverse),
                        onPressed: () => Navigator.pop(context),
                      ),
                      if (_isRecording)
                        Container(
                          padding: EdgeInsets.symmetric(
                            horizontal: AppSpacing.md,
                            vertical: AppSpacing.sm,
                          ),
                          decoration: BoxDecoration(
                            color: AppColors.error,
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Row(
                            children: [
                              Container(
                                width: 8,
                                height: 8,
                                decoration: BoxDecoration(
                                  color: AppColors.textInverse,
                                  shape: BoxShape.circle,
                                ),
                              ),
                              SizedBox(width: AppSpacing.xs),
                              Text(
                                _formatDuration(_recordingDuration),
                                style: AppTextStyles.label(AppColors.textInverse),
                              ),
                            ],
                          ),
                        ),
                      IconButton(
                        icon: Icon(Icons.flip_camera_ios, color: AppColors.textInverse),
                        onPressed: _switchCamera,
                      ),
                    ],
                  ),
                ),
              ),
              Spacer(),
              // Bottom Controls
              Padding(
                padding: EdgeInsets.all(AppSpacing.xl),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    // Record Button
                    GestureDetector(
                      onTapDown: (_) => _startRecording(),
                      onTapUp: (_) => _stopRecording(),
                      onLongPress: _startRecording,
                      child: Container(
                        width: 72,
                        height: 72,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: AppColors.textInverse.withOpacity(0.3),
                          border: Border.all(
                            color: AppColors.textInverse,
                            width: 4,
                          ),
                        ),
                        child: Center(
                          child: Container(
                            width: 56,
                            height: 56,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              color: _isRecording
                                  ? AppColors.error
                                  : AppColors.textInverse,
                            ),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
```

---

## 9. Animation Guidelines

### 9.1 Animation Principles

**Duration Guidelines:**
- Micro-interactions: 150-200ms
- Page transitions: 300ms
- Modal appearances: 250ms
- List animations: 200-400ms
- Loading states: Variable

**Easing Functions:**
- **Ease-out**: Most interactions (natural deceleration)
- **Ease-in-out**: Page transitions (smooth both ways)
- **Spring**: Playful, bouncy interactions (sparingly)

---

### 9.2 Animation Tokens

```dart
// Flutter - Animation Constants
class AppAnimations {
  // Durations
  static const Duration fast = Duration(milliseconds: 150);
  static const Duration normal = Duration(milliseconds: 300);
  static const Duration slow = Duration(milliseconds: 500);
  
  // Curves
  static const Curve easeOut = Curves.easeOut;
  static const Curve easeInOut = Curves.easeInOut;
  static const Curve spring = Curves.elasticOut;
  
  // Standard Animation Controller
  static AnimationController createController(TickerProvider vsync) {
    return AnimationController(
      duration: normal,
      vsync: vsync,
    );
  }
}
```

```typescript
// React Native - Animation Constants
import { Animated, Easing } from 'react-native';

export const animations = {
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  easing: {
    easeOut: Easing.out(Easing.ease),
    easeInOut: Easing.inOut(Easing.ease),
    spring: Easing.elastic(1),
  },
};

// Helper function
export const createAnimation = (duration = animations.duration.normal) => {
  return new Animated.Value(0);
};
```

---

### 9.3 Common Animations

#### Fade In
```dart
// Flutter
class FadeInAnimation extends StatefulWidget {
  final Widget child;
  final Duration duration;
  
  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0.0, end: 1.0),
      duration: duration,
      curve: Curves.easeOut,
      builder: (context, value, child) {
        return Opacity(
          opacity: value,
          child: child,
        );
      },
      child: child,
    );
  }
}
```

#### Slide Up
```dart
// Flutter
class SlideUpAnimation extends StatefulWidget {
  final Widget child;
  final Duration duration;
  
  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<Offset>(
      tween: Tween(
        begin: Offset(0, 0.1),
        end: Offset.zero,
      ),
      duration: duration,
      curve: Curves.easeOut,
      builder: (context, value, child) {
        return Transform.translate(
          offset: Offset(0, value.dy * MediaQuery.of(context).size.height),
          child: child,
        );
      },
      child: child,
    );
  }
}
```

#### Scale Animation
```dart
// Flutter - Button Press Animation
class ScaleOnTap extends StatefulWidget {
  final Widget child;
  final VoidCallback? onTap;
  
  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: (_) => _controller.forward(),
      onTapUp: (_) {
        _controller.reverse();
        onTap?.call();
      },
      onTapCancel: () => _controller.reverse(),
      child: ScaleTransition(
        scale: _animation,
        child: child,
      ),
    );
  }
}
```

---

### 9.4 List Animations

```dart
// Flutter - Staggered List Animation
class StaggeredListAnimation extends StatelessWidget {
  final List<Widget> children;
  
  @override
  Widget build(BuildContext context) {
    return Column(
      children: children.asMap().entries.map((entry) {
        return TweenAnimationBuilder<double>(
          tween: Tween(begin: 0.0, end: 1.0),
          duration: Duration(
            milliseconds: 200 + (entry.key * 50),
          ),
          curve: Curves.easeOut,
          builder: (context, value, child) {
            return Opacity(
              opacity: value,
              child: Transform.translate(
                offset: Offset(0, 20 * (1 - value)),
                child: child,
              ),
            );
          },
          child: entry.value,
        );
      }).toList(),
    );
  }
}
```

---

### 9.5 Page Transitions

```dart
// Flutter - Custom Page Route
class SlidePageRoute<T> extends PageRouteBuilder<T> {
  final Widget page;
  
  SlidePageRoute({required this.page})
      : super(
          pageBuilder: (context, animation, secondaryAnimation) => page,
          transitionsBuilder: (context, animation, secondaryAnimation, child) {
            const begin = Offset(1.0, 0.0);
            const end = Offset.zero;
            const curve = Curves.easeInOut;
            
            var tween = Tween(begin: begin, end: end).chain(
              CurveTween(curve: curve),
            );
            
            return SlideTransition(
              position: animation.drive(tween),
              child: child,
            );
          },
          transitionDuration: Duration(milliseconds: 300),
        );
}
```

---

## 10. Component Library

### 10.1 Reusable Components List

#### Navigation
- `AppBar` - Custom app bar with back button, title, actions
- `BottomTabBar` - Primary navigation tabs
- `TabBar` - Secondary tab navigation
- `Drawer` - Side navigation drawer

#### Layout
- `Container` - Base container with spacing
- `Section` - Section wrapper with spacing
- `Divider` - Horizontal/vertical dividers
- `Spacer` - Flexible spacing component

#### Feedback
- `Toast` - Non-intrusive notifications
- `Snackbar` - Actionable notifications
- `LoadingIndicator` - Loading states
- `SkeletonLoader` - Content placeholders
- `EmptyState` - Empty state illustrations

#### Data Display
- `Badge` - Status badges, counts
- `Avatar` - User/company avatars
- `Tag` - Categorization tags
- `ProgressBar` - Progress indicators
- `StatCard` - Statistics display

#### Overlays
- `Modal` - Full-screen modals
- `BottomSheet` - Bottom sheet modals
- `Dialog` - Confirmation dialogs
- `Tooltip` - Contextual help

#### Forms
- `TextInput` - Text input fields
- `SearchInput` - Search bars
- `Select` - Dropdown selects
- `Checkbox` - Checkboxes
- `Radio` - Radio buttons
- `Switch` - Toggle switches
- `Slider` - Range sliders
- `DatePicker` - Date selection

#### Media
- `VideoThumbnail` - Video preview thumbnails
- `VideoPlayer` - Full video player
- `Image` - Optimized image component
- `Avatar` - Profile images

---

### 10.2 Component Usage Examples

#### Badge Component
```dart
// Flutter
Badge(
  label: 'New',
  variant: BadgeVariant.success,
  size: BadgeSize.small,
)
```

#### Empty State Component
```dart
// Flutter
EmptyState(
  icon: Icons.inbox,
  title: 'No applications yet',
  message: 'Start applying to jobs to see them here',
  action: PrimaryButton(
    label: 'Browse Jobs',
    onPressed: () {},
  ),
)
```

#### Skeleton Loader
```dart
// Flutter
SkeletonLoader(
  child: Column(
    children: [
      SkeletonBox(height: 20, width: 200),
      SizedBox(height: 8),
      SkeletonBox(height: 16, width: 150),
    ],
  ),
)
```

---

## 11. Best Practices

### 11.1 Accessibility

**Color Contrast:**
- Minimum 4.5:1 for normal text
- Minimum 3:1 for large text
- Don't rely solely on color for information

**Touch Targets:**
- Minimum 44x44 points (iOS)
- Minimum 48x48 dp (Android)
- Adequate spacing between interactive elements

**Text Scaling:**
- Support up to 200% system font size
- Use relative units (sp, dp)
- Test with large text sizes

**Screen Readers:**
- Provide semantic labels
- Use proper heading hierarchy
- Announce dynamic content changes

---

### 11.2 Performance

**Image Optimization:**
- Use appropriate image sizes
- Implement lazy loading
- Cache images appropriately
- Use WebP format when possible

**Animation Performance:**
- Use native animations (Animated API)
- Avoid animating expensive properties
- Test on low-end devices
- Respect reduced motion preferences

**List Performance:**
- Implement virtualization for long lists
- Use `ListView.builder` / `FlatList`
- Optimize item rendering
- Debounce scroll events

---

### 11.3 Responsive Design

**Breakpoints:**
- Mobile: 0-599px
- Tablet: 600-1023px
- Desktop: 1024px+

**Adaptive Layouts:**
- Use flexible layouts (Flex, Grid)
- Test on various screen sizes
- Handle orientation changes
- Consider foldable devices

---

### 11.4 Dark Mode Implementation

**Color Adaptation:**
- Use semantic color tokens
- Test all components in both modes
- Ensure sufficient contrast
- Adjust opacity values appropriately

**Image/Video Handling:**
- Slight opacity reduction in dark mode
- Consider dark mode variants
- Test with various content types

---

### 11.5 Code Organization

**Component Structure:**
```
components/
  ├── buttons/
  │   ├── primary_button.dart
  │   ├── secondary_button.dart
  │   └── icon_button.dart
  ├── cards/
  │   ├── standard_card.dart
  │   └── job_card.dart
  ├── inputs/
  │   ├── text_input.dart
  │   └── search_input.dart
  └── ...
```

**Naming Conventions:**
- Components: PascalCase (e.g., `PrimaryButton`)
- Files: snake_case (e.g., `primary_button.dart`)
- Variables: camelCase (e.g., `isLoading`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_DURATION`)

---

### 11.6 Testing Considerations

**Component Testing:**
- Test all variants
- Test all states (enabled, disabled, loading)
- Test accessibility
- Test dark mode

**Visual Regression:**
- Screenshot testing
- Compare light/dark modes
- Test on multiple devices

---

## 12. Implementation Notes

### 12.1 Flutter Specific

**Dependencies:**
```yaml
dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.0
  video_player: ^2.0.0
  camera: ^0.10.0
  image_picker: ^1.0.0
```

**Theme Configuration:**
```dart
ThemeData(
  primaryColor: AppColors.primary,
  scaffoldBackgroundColor: AppColors.background,
  fontFamily: AppFonts.primary,
  // ... more theme configuration
)
```

---

### 12.2 React Native Specific

**Dependencies:**
```json
{
  "dependencies": {
    "react-native": "^0.72.0",
    "react-native-video": "^5.0.0",
    "react-native-camera": "^4.0.0",
    "@react-native-community/blur": "^4.0.0"
  }
}
```

**Theme Provider:**
```typescript
// Theme context for dark mode
export const ThemeProvider: React.FC = ({ children }) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;
  
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};
```

---

## Conclusion

This design system provides a comprehensive foundation for building a premium, accessible, and scalable mobile recruitment application. All components are designed with:

- **Mobile-first** approach
- **Accessibility** compliance (WCAG 2.1 AA)
- **Scalability** for future growth
- **Cross-platform** compatibility (Flutter/React Native)

Regular updates and refinements based on user feedback and platform updates are recommended to maintain the system's effectiveness.

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Maintained By**: Design & Engineering Teams

