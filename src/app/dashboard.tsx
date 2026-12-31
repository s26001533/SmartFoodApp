import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { useRouter } from 'expo-router';

export default function Dashboard() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* Welcome */}
                <View style={styles.header}>
                    <Text style={styles.hello}>Hello,</Text>
                    <Text style={styles.subtitle}>
                        Let's make healthy choices today!
                    </Text>
                </View>

                {/* Food Journey */}
                <View style={styles.journey}>
                    <View style={styles.journeyTop}>
                        <View>
                            <Text style={styles.sectionTitle}>
                                Your Food Journey
                            </Text>

                            <TouchableOpacity style={styles.dropdown}>
                                <Text style={styles.dropdownText}>This Week  ﹀</Text>
                            </TouchableOpacity>
                        </View>

                        <Image
                            source={require('../../assets/images/eggsalad.png')}
                            style={styles.foodImage}
                        />
                    </View>

                    {/* Statistics */}
                    <View style={styles.stats}>
                        <View style={styles.statItem}>
                            <Text style={styles.statIcon}>𓎩</Text>
                            <Text style={styles.statNumber}>12</Text>
                            <Text style={styles.statLabel}>Meals</Text>
                        </View>

                        <View style={styles.statItem}>
                            <Text style={styles.statIcon}>⛉</Text>
                            <Text style={styles.statNumber}>2.5Kg</Text>
                            <Text style={styles.statLabel}>Saved</Text>
                        </View>

                        <View style={styles.statItem}>
                            <Text style={styles.statIcon}>♡</Text>
                            <Text style={styles.statNumber}>85%</Text>
                            <Text style={styles.statLabel}>Healthy</Text>
                        </View>
                    </View>
                </View>

                {/* Quick Access */}
                <View style={styles.quickHeader}>
                    <Text style={styles.quickTitle}>Quick Access</Text>
                    <Text style={styles.seeAll}>See all  ›</Text>
                </View>

                <View style={styles.quickAccess}>
                    <TouchableOpacity
                        style={styles.quickCard}
                    >
                        <Text style={styles.quickIcon}>𖠩</Text>
                        <Text style={styles.quickText}>Inventory</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.quickCard}

                    >
                        <Text style={styles.quickIcon}>⸙</Text>
                        <Text style={styles.quickText}>Recipes</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.quickCard}
                    >
                        <Text style={styles.quickIcon}>♧</Text>
                        <Text style={styles.quickText}>Shopping List</Text>
                    </TouchableOpacity>
                </View>

                {/* Meal Plan */}
                <View style={styles.mealCard}>
                    <Image
                        source={require('../../assets/images/mealplan.png')}
                        style={styles.mealImage}
                    />

                    <View style={styles.mealContent}>
                        <Text style={styles.mealTitle}>
                            Today's Meal Plan
                        </Text>

                        <Text style={styles.mealSubtitle}>
                            Healthy Veg bowl
                        </Text>

                        <TouchableOpacity style={styles.viewButton}>
                            <Text style={styles.viewText}>View Plan  →</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>⌂</Text>
                    <Text style={styles.navText}>Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>𖠩</Text>
                    <Text style={styles.navText}>Inventory</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.addButton}>
                    <Text style={styles.addText}>+</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>♡</Text>
                    <Text style={styles.navText}>Recipes</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.navItem}>
                    <Text style={styles.navIcon}>•••</Text>
                    <Text style={styles.navText}>More</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#D5F0A5',
    },
    header: {
        paddingHorizontal: 25,
        paddingTop: 30,
        paddingBottom: 25,
    },
    hello: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#193B13',
    },
    subtitle: {
        fontSize: 18,
        color: '#193B13',
    },
    journey: {
        backgroundColor: '#E2F2BC',
        marginHorizontal: 18,
        padding: 18,
        borderRadius: 12,
    },
    journeyTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 21,
        color: '#263C1A',
        marginBottom: 20,
    },
    dropdown: {
        backgroundColor: '#D1E7A3',
        padding: 12,
        borderRadius: 5,
    },
    dropdownText: {
        fontSize: 17,
        color: '#263C1A',
    },
    foodImage: {
        width: 115,
        height: 110,
        borderRadius: 5,
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 35,
    },
    statItem: {
        alignItems: 'center',
    },
    statIcon: {
        fontSize: 34,
        color: '#183A17',
    },
    statNumber: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#263C1A',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 18,
        color: '#263C1A',
    },
    quickHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: 22,
        marginTop: 20,
        marginBottom: 15,
    },
    quickTitle: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#172D13',
    },
    seeAll: {
        fontSize: 17,
        color: '#263C1A',
    },
    quickAccess: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginHorizontal: 12,
    },
    quickCard: {
        backgroundColor: '#C8E39A',
        width: '30%',
        height: 125,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,
    },
    quickIcon: {
        fontSize: 42,
        color: '#172D13',
    },
    quickText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#172D13',
        marginTop: 8,
    },
    mealCard: {
        backgroundColor: '#E2F2BC',
        margin: 18,
        padding: 15,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
    },
    mealImage: {
        width: 115,
        height: 185,
        borderRadius: 5,
    },
    mealContent: {
        flex: 1,
        marginLeft: 15,
    },
    mealTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#263C1A',
    },
    mealSubtitle: {
        fontSize: 17,
        color: '#263C1A',
        marginTop: 12,
    },
    viewButton: {
        backgroundColor: '#CBE6A0',
        padding: 13,
        borderRadius: 30,
        marginTop: 25,
        alignItems: 'center',
    },
    viewText: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#263C1A',
    },
    bottomNav: {
        height: 75,
        backgroundColor: '#D5F0A5',
        borderTopWidth: 1,
        borderTopColor: '#82975A',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    navItem: {
        alignItems: 'center',
    },
    navIcon: {
        fontSize: 27,
        color: '#172D13',
    },
    navText: {
        fontSize: 13,
        color: '#172D13',
    },
    addButton: {
        width: 55,
        height: 55,
        borderWidth: 2,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addText: {
        fontSize: 35,
        color: '#172D13',
    },
});