import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { COLORS } from '../constants/theme';

export default function LoginScreen({ navigation }) {
    const [phoneNumber, setPhoneNumber] = useState('');
    const isButtonDisabled = phoneNumber.length < 7;

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <View style={styles.topSection}>
                <Text style={styles.logo}>NovaPay</Text>
                <Text style={styles.heading}>Welcome back</Text>
            </View>

            <View style={styles.formSection}>
                <View style={styles.inputContainer}>
                    <Text style={styles.callingCode}>🇳🇬 +234</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Phone number"
                        placeholderTextColor={COLORS.textMuted}
                        keyboardType="phone-pad"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                    />
                </View>

                <TouchableOpacity style={styles.fakePinInput} activeOpacity={0.8} onPress={() => navigation.navigate('PinEntry')}>
                    <View style={styles.dotsRow}>
                        {[...Array(6)].map((_, i) => <View key={i} style={styles.fakeDot} />)}
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.forgotLink}>
                    <Text style={styles.forgotText}>Forgot PIN?</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.bottomSection}>
                <TouchableOpacity
                    style={[styles.loginButton, isButtonDisabled && styles.disabledButton]}
                    disabled={isButtonDisabled}
                    onPress={() => navigation.navigate('PinEntry')}
                >
                    <Text style={[styles.loginButtonText, isButtonDisabled && styles.disabledButtonText]}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.biometricButton}>
                    <Text style={styles.biometricIcon}>🔒</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.signupLink}>
                    <Text style={styles.signupTextMain}>New to NovaPay? <Text style={styles.signupTextAccent}>Sign up</Text></Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingHorizontal: 24,
    },
    topSection: {
        marginTop: 60,
        alignItems: 'center',
    },
    logo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    heading: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.textMain,
        alignSelf: 'flex-start',
        marginTop: 24,
    },
    formSection: {
        flex: 1,
        justifyContent: 'center',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 50,
        backgroundColor: COLORS.white,
    },
    callingCode: {
        fontSize: 16,
        color: COLORS.textMain,
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: COLORS.textMain,
        height: '100%',
    },
    fakePinInput: {
        marginTop: 20,
        height: 50,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        justifyContent: 'center',
        backgroundColor: COLORS.white,
    },
    dotsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
    },
    fakeDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.disabledText,
    },
    forgotLink: {
        alignSelf: 'flex-end',
        marginTop: 12,
    },
    forgotText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.primary,
    },
    bottomSection: {
        marginBottom: 40,
        alignItems: 'center',
    },
    loginButton: {
        width: '100%',
        height: 50,
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: COLORS.disabledBg,
    },
    loginButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    disabledButtonText: {
        color: COLORS.disabledText,
    },
    biometricButton: {
        marginTop: 24,
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    biometricIcon: {
        fontSize: 28,
    },
    signupLink: {
        marginTop: 20,
    },
    signupTextMain: {
        fontSize: 14,
        color: COLORS.textMain,
    },
    signupTextAccent: {
        fontWeight: 'bold',
        color: COLORS.accent,
    },
});