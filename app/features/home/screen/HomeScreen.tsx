import React from 'react';
import { View, ScrollView, StyleSheet, Image } from "react-native";
import {
    Appbar,
    Avatar,
    Text,
    Card,
    Button,
    Chip,
    Divider,
    useTheme,
} from "react-native-paper";
import MapView, { Marker, Polyline } from 'react-native-maps';
import { getDistance } from 'geolib';
import DeliveryCard from '../components/DeliveryCard';
import { COLORS } from '@/constants/colors';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function HomeScreen() {
    const initialRegion = {
        latitude: 10.762622,
        longitude: 106.660172,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
    };
    const points = [
        { latitude: 10.762622, longitude: 106.660172 },
        { latitude: 10.776889, longitude: 106.700806 },
        { latitude: 10.788969, longitude: 106.695373 },
    ];


    const deliveries = [
        {
            code: "DH-009",
            address: "123 Đường Nguyễn Văn Cừ, Q.5, TP.HCM",
            area: "Công ty TNHH ABC",
            weight: "5.2 kg",
            time: "14:30 - 15:00",
            status: "Tiếp theo",
        },
        {
            code: "DH-008",
            address: "456 Đường Lê Văn Sỹ, Q.3, TP.HCM",
            area: "Siêu thị Mini Mart",
            weight: "2.5 kg",
            time: "Đã giao: 13:45",
            status: "Hoàn thành",
        },
        {
            code: "DH-007",
            address: "789 Đường Trần Hưng Đạo, Q.1, TP.HCM",
            area: "Nhà hàng Phương Nam",
            weight: "3.0 kg",
            time: "Khách vắng mặt",
            status: "Thất bại",
        },
        {
            code: "DH-006",
            address: "321 Đường Phan Xích Long, Q. Phú Nhuận, TP.HCM",
            area: "Cửa hàng Điện tử TechWorld",
            weight: "4.1 kg",
            time: "15:30 - 16:00",
            status: "Chờ",
        }
    ];

    return (
        <View style={styles.container}>
            <Appbar.Header mode="small" elevated style={styles.header}>
                <Avatar.Image size={45} source={require("../../../../assets/images/avatar.png")} style={{ marginRight: 10 }} />
                <Appbar.Content
                    title={
                        <View>
                            <Text style={{ fontWeight: 'bold', fontSize: 24, color: "#fff" }}>Nguyễn Văn A</Text>
                            <Text style={{ fontSize: 18, color: '#fff' }}>Tài xế giao hàng</Text>
                        </View>
                    }
                />
                <Appbar.Action icon="bell-outline" color="#fff" size={25} onPress={() => { }} />
            </Appbar.Header>

            <Card style={styles.routeCard}>
                <Card.Content>
                    <View style={styles.rowBetween}>
                        <Text variant="titleMedium" style={{ color: "#fff", fontWeight: "bold" }}>Tuyến đường hôm nay</Text>
                        <Chip
                            textStyle={{ color: "#fff", }}
                            style={styles.routeChip}
                            compact
                        >
                            Route #RT-001
                        </Chip>
                    </View>

                    <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20, marginHorizontal: 10 }}>
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <Text variant='titleLarge' style={{ color: "#fff", fontWeight: "bold" }}>12</Text>
                            <Text variant='titleSmall' style={{ color: "#fff" }}>Tổng điểm</Text>
                        </View>
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <Text variant='titleLarge' style={{ color: "#1eee8dff", fontWeight: "bold" }}>8</Text>
                            <Text variant='titleSmall' style={{ color: "#fff" }}>Hoàn thành</Text>
                        </View>
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <Text variant='titleLarge' style={{ color: "#f8c057ff", fontWeight: "bold" }}>4</Text>
                            <Text variant='titleSmall' style={{ color: "#fff" }}>Còn lại</Text>
                        </View>
                    </View>
                </Card.Content>
            </Card>

            <ScrollView contentContainerStyle={styles.scroll}>
                <View>
                    <MapView
                        style={{ width: '100%', height: 200, borderRadius: 10 }}
                        initialRegion={initialRegion}
                    >
                        {points.map((point, index) => (
                            <Marker
                                key={index}
                                coordinate={point}
                                title={`Điểm ${index + 1}`}
                            />
                        ))}

                        <Polyline
                            coordinates={points}
                            strokeColor="#007AFF"
                            strokeWidth={4}
                        />
                    </MapView>

                    <Text style={{ position: "absolute", left: 10, bottom: 30, backgroundColor: "rgba(255,255,255,0.9)", padding: 10, borderRadius: 10, }}>Điểm tiếp theo: {(getDistance(initialRegion, points[1]) / 1000).toFixed(1)}km</Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5, paddingHorizontal: 10 }}>
                    <Text variant="titleMedium" style={{ fontWeight: "bold" }}>Điểm giao hàng</Text>
                    <Button mode="text" compact>
                        <Text style={{ color: "#305CDE" }}> Xem bản đồ</Text>
                    </Button>
                </View>

                <View style={{ marginTop: 5, }}>
                    {deliveries.map((delivery, index) => {
                        let statusStyle = { color: COLORS.colorNext, bg: COLORS.bgNext }
                        if (delivery.status === 'Hoàn thành') {
                            statusStyle = {
                                color: COLORS.colorCompleted,
                                bg: COLORS.bgCompleted

                            }
                        }
                        if (delivery.status === 'Thất bại') {
                            statusStyle = {
                                color: COLORS.colorFailed,
                                bg: COLORS.bgFailed

                            }
                        }
                        if (delivery.status === 'Chờ') {
                            statusStyle = {
                                color: COLORS.colorPending,
                                bg: COLORS.bgPending
                            }
                        }

                        return <DeliveryCard key={index} data={delivery} statusStyle={statusStyle} />
                    }


                    )}
                </View>
            </ScrollView>

            <View style={{ marginBottom: 20, marginHorizontal: 10, flexDirection: "row", justifyContent: "space-between" }}>
                <Button icon="check" mode="contained" style={{ borderRadius: 5, width: 220, backgroundColor: "#305CDE" }}>
                    <Text style={{ color: "#fff" }}> Check - In điểm</Text>
                </Button>

                <Button style={{ borderRadius: 5, width: 2, backgroundColor: "#fff", borderColor: "#c9c9c9ff", borderWidth: 1 }}>
                    <AntDesign name="warning" size={24} color="black" />
                </Button>

                <Button mode="contained" style={{ borderRadius: 5, width: 2, backgroundColor: "#fff", borderColor: "#c9c9c9ff", borderWidth: 1 }}>
                    <Text style={{ fontSize: 24 }}>...</Text>
                </Button>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    },
    header: {
        backgroundColor: "#305CDE",
        paddingHorizontal: 10,
        paddingVertical: 10,
        alignItems: 'center',
    },
    scroll: {

    },
    routeCard: {
        backgroundColor: "#305CDE",
        opacity: 0.9,
        borderRadius: 0,
    },
    rowBetween: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    routeChip: {
        backgroundColor: 'rgba(255, 255, 255, 0.3)',

    },
});
