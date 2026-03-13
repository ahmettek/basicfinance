import React, { useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  Animated as RNAnimated,
  Dimensions,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { AppColors } from '@/constants/theme';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const SHEET_HEIGHT = Math.min(SCREEN_HEIGHT * 0.45, 340);

interface AddChoiceSheetProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (type: 'borc' | 'yatirim') => void;
}

export function AddChoiceSheet({
  visible,
  onClose,
  onSelect,
}: AddChoiceSheetProps) {
  const translateY = useRef(new RNAnimated.Value(SHEET_HEIGHT)).current;
  const overlayOpacity = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      RNAnimated.parallel([
        RNAnimated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        RNAnimated.timing(overlayOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      RNAnimated.parallel([
        RNAnimated.timing(translateY, {
          toValue: SHEET_HEIGHT,
          duration: 250,
          useNativeDriver: true,
        }),
        RNAnimated.timing(overlayOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleClose = useCallback(() => {
    RNAnimated.parallel([
      RNAnimated.timing(translateY, {
        toValue: SHEET_HEIGHT,
        duration: 250,
        useNativeDriver: true,
      }),
      RNAnimated.timing(overlayOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => onClose());
  }, [translateY, overlayOpacity, onClose]);

  const handleSelect = useCallback(
    (type: 'borc' | 'yatirim') => () => {
      onSelect(type);
    },
    [onSelect]
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <RNAnimated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
        <Pressable style={styles.overlayPressable} onPress={handleClose} />
      </RNAnimated.View>

      <RNAnimated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
        <View style={styles.handleWrapper}>
          <View style={styles.handle} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Ne eklemek istiyorsunuz?</Text>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              pressed && styles.optionPressed,
            ]}
            onPress={handleSelect('yatirim')}
          >
            <View style={[styles.optionIcon, { backgroundColor: AppColors.primary }]}>
              <MaterialIcons name="trending-up" size={24} color={AppColors.white} />
            </View>
            <Text style={styles.optionLabel}>Yatırım</Text>
            <MaterialIcons name="chevron-right" size={24} color={AppColors.textLight} />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.option,
              pressed && styles.optionPressed,
            ]}
            onPress={handleSelect('borc')}
          >
            <View style={[styles.optionIcon, { backgroundColor: AppColors.negative }]}>
              <MaterialIcons name="account-balance" size={24} color={AppColors.white} />
            </View>
            <Text style={styles.optionLabel}>Borç</Text>
            <MaterialIcons name="chevron-right" size={24} color={AppColors.textLight} />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.cancelButton,
              pressed && styles.cancelButtonPressed,
            ]}
            onPress={handleClose}
          >
            <Text style={styles.cancelButtonText}>İptal</Text>
          </Pressable>
        </View>
      </RNAnimated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  overlayPressable: {
    flex: 1,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SHEET_HEIGHT,
    backgroundColor: AppColors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 20,
  },
  handleWrapper: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 8,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(26,26,26,0.15)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: AppColors.textDark,
    marginBottom: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(26,26,26,0.06)',
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(26,26,26,0.04)',
  },
  optionPressed: {
    opacity: 0.9,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.textDark,
  },
  cancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  cancelButtonPressed: {
    opacity: 0.7,
  },
  cancelButtonText: {
    fontSize: 16,
    color: AppColors.textMedium,
  },
});
