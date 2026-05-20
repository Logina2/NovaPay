import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/theme';

export default function ErrorScreen({ route, navigation }) {
    const isSuccess = route.params?.isSuccess ?? false;

    useEffect(() => {
        if (isSuccess) {
            const timer = setTimeout(() => {
                alert('Navigating to Home Dashboard Screen');
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [isSuccess]);

    return (
        <View style={styles.container}>
            {isSuccess ? (
                <View style={styles.centerContent}>
                    <View style={[styles.iconCircle, { backgroundColor: COLORS.accent }]}>
                        <Text style={styles.iconText}>✓</Text>
                    </View>
                    <Text style={styles.title}>Login Successful</Text>
                </View>
            ) : (
                <View style={styles.centerContent}>
                    <View style={[styles.iconCircle, { backgroundColor: COLORS.error }]}>
                        <Text style={styles.iconText}>⚠️</Text>
                    </View>
                    <Text style={styles.title}>Connection Error</Text>
                    <Text style={styles.message}>Please check your internet connection and try again.</Text>
                    <TouchableOpacity style={styles.retryButton} onPress={() => navigation.replace('Login')}>
                        <Text style={styles.retryText}>Try Again</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    centerContent: {
        alignItems: 'center',
        width: '100%',
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    iconText: {
        fontSize: 36,
        color: COLORS.white,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.textMain,
        marginBottom: 12,
    },
    message: {
        fontSize: 14,
        color: COLORS.textMuted,
        textAlign: 'center',
        marginBottom: 32,
    },
    retryButton: {
        width: 180,
        height: 48,
        backgroundColor: COLORS.primary,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    retryText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
});