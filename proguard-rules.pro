# AquaRing Tracker — ProGuard / R8 rules
# Standard, conservative rules only. No third-party obfuscation tools.
# Copy this file to android/app/proguard-rules.pro after `expo prebuild`
# (Expo also generates a default file there; append these lines if needed).

# --- React Native / Hermes ---
-keep class com.facebook.react.** { *; }
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }
-dontwarn com.facebook.react.**
-dontwarn com.facebook.hermes.**

# --- Expo modules ---
-keep class expo.modules.** { *; }
-dontwarn expo.modules.**

# --- react-native-svg ---
-keep public class com.horcrux.svg.** { *; }
-dontwarn com.horcrux.svg.**

# --- react-native-screens ---
-keep class com.swmansion.** { *; }
-dontwarn com.swmansion.**

# --- AsyncStorage ---
-keep class com.reactnativecommunity.asyncstorage.** { *; }
-dontwarn com.reactnativecommunity.asyncstorage.**

# Keep annotations and native method names.
-keepattributes *Annotation*
-keepclasseswithmembernames class * {
    native <methods>;
}
