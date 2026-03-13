import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Modal,
  TextInput,
  Animated as RNAnimated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AppColors } from '@/constants/theme';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const SHEET_HEIGHT = Math.min(SCREEN_HEIGHT * 0.55, 420);

interface AddFormSheetProps {
  visible: boolean;
  type: 'borc' | 'yatirim' | null;
  onClose: () => void;
  onSubmit: (data: { name: string; amount: string }) => void;
}

export function AddFormSheet({
  visible,
  type,
  onClose,
  onSubmit,
}: AddFormSheetProps) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const translateY = useRef(new RNAnimated.Value(SHEET_HEIGHT)).current;
  const overlayOpacity = useRef(new RNAnimated.Value(0)).current;

  const isVisible = visible && type !== null;

  useEffect(() => {
    if (isVisible) {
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
  }, [isVisible]);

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
    ]).start(() => {
      setName('');
      setAmount('');
      onClose();
    });
  }, [translateY, overlayOpacity, onClose]);

  const handleSubmit = useCallback(() => {
    if (name.trim()) {
      onSubmit({ name: name.trim(), amount: amount.trim() });
      setName('');
      setAmount('');
    }
  }, [name, amount, onSubmit]);

  if (!type) return null;

  const title = type === 'borc' ? 'Borç Ekle' : 'Yatırım Ekle';

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        style={StyleSheet.absoluteFill}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <RNAnimated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
          <Pressable style={styles.overlayPressable} onPress={handleClose} />
        </RNAnimated.View>

        <RNAnimated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          <View style={styles.handleWrapper}>
            <View style={styles.handle} />
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>

            <Text style={styles.label}>İsim</Text>
            <TextInput
              style={styles.input}
              placeholder="Örn: Banka kredisi"
              placeholderTextColor={AppColors.textLight}
              value={name}
              onChangeText={setName}
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={[styles.label, { marginTop: 16 }]}>Tutar (TL)</Text>
            <TextInput
              style={styles.input}
              placeholder="0,00"
              placeholderTextColor={AppColors.textLight}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
            />

            <View style={styles.buttons}>
              <Pressable
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleClose}
              >
                <Text style={styles.cancelButtonText}>İptal</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.submitButton,
                  pressed && styles.buttonPressed,
                  !name.trim() && styles.submitButtonDisabled,
                ]}
                onPress={handleSubmit}
                disabled={!name.trim()}
              >
                <Text
                  style={[
                    styles.submitButtonText,
                    !name.trim() && styles.submitButtonTextDisabled,
                  ]}
                >
                  Kaydet
                </Text>
              </Pressable>
            </View>
          </View>
        </RNAnimated.View>
      </KeyboardAvoidingView>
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
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: AppColors.textDark,
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(26,26,26,0.06)',
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    color: AppColors.textDark,
    borderWidth: 1,
    borderColor: 'rgba(26,26,26,0.04)',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
    borderWidth: 2,
    borderColor: 'rgba(26,26,26,0.15)',
    backgroundColor: 'transparent',
  },
  submitButton: {
    flex: 1,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9999,
    backgroundColor: '#1A1A1A',
    borderWidth: 2,
    borderColor: '#1A1A1A',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  buttonPressed: {
    opacity: 0.9,
  },
  cancelButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: 'rgba(26,26,26,0.6)',
    letterSpacing: 0.3,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: AppColors.white,
  },
  submitButtonTextDisabled: {
    color: AppColors.textLight,
  },
});
