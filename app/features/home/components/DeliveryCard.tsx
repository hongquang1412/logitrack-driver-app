import React from "react";
import { View, StyleSheet } from "react-native";
import { Card, Text, Button, Chip, IconButton } from "react-native-paper";

interface Props {
    data: {
        code: string;
        address: string;
        area: string;
        weight: string;
        time: string;
        status: string;
    };
    statusStyle?: {
        color?: string,
        bg?: string
    };
}

export default function DeliveryCard({ data, statusStyle }: Props) {
    const isCompleted = data.status === "Hoàn thành";
    const isFailed = data.status === "Thất bại";
    const isPending = data.status === "Chờ";
    const isNext = data.status === "Tiếp theo";

    return (
        <Card
            style={[
                styles.card,
                isCompleted && styles.successCard,
                isFailed && styles.failedCard,
                isPending && styles.pedingCard,
                isNext && styles.nextCard,
            ]}
        >
            <Card.Content>
                <View style={styles.header}>
                    <Chip style={[styles.statusChip, { backgroundColor: statusStyle?.bg }]}>
                        <Text style={{ color: statusStyle?.color ?? "#000", fontWeight: "bold", }}>
                            {data.status}
                        </Text>
                    </Chip>
                    <Text style={styles.orderId}>#{data.code}</Text>

                </View>


                <Text variant="bodySmall" style={styles.area}>
                    {data.area}
                </Text>
                <Text variant="bodySmall" style={styles.address}>
                    {data.address}
                </Text>

                <View style={styles.infoRow}>
                    <Text variant="bodySmall" style={{ marginRight: 10 }}>{data.time}</Text>
                    <Text variant="bodySmall" style={{ marginRight: 10 }}>{data.weight}</Text>
                </View>

                {!isCompleted && !isFailed && !isPending && (
                    <View style={styles.actionRow}>
                        <Button mode="contained" style={styles.btn}>
                            Đến điểm
                        </Button>
                        <IconButton icon="phone" mode="contained-tonal" style={{ borderRadius: 5, backgroundColor: "#fff", borderColor: "#c9c9c9ff", borderWidth: 1 }} onPress={() => { }} />
                    </View>
                )}

                {isFailed && (
                    <Button
                        mode="contained-tonal"
                        textColor="#E53935"
                        style={{ backgroundColor: "#FCE4EC", marginTop: 8 }}
                    >
                        Thử lại sau
                    </Button>
                )}
            </Card.Content>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 12,
        borderRadius: 14,
    },
    successCard: {
        backgroundColor: "#FFF",
    },
    failedCard: {
        backgroundColor: "#FFF",
    },
    pedingCard: {
        backgroundColor: "#FFF",
        opacity: 0.8
    },
    nextCard: {
        backgroundColor: "#fff",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 6,
    },
    statusChip: {
        marginRight: 6,
        height: 30,
        minWidth: 80,

    },
    orderId: {
        fontSize: 12,
        color: "#777",
    },
    area: {
        fontWeight: "bold",
        fontSize: 16,
        marginTop: 5
    },
    address: {
        color: "#555",
        marginTop: 5
    },
    infoRow: {
        flexDirection: "row",
        marginTop: 6,
    },
    actionRow: {
        flexDirection: "row",
        marginTop: 10,
        alignItems: "center",
    },
    btn: {
        flex: 1,
        backgroundColor: "#305CDE",
        borderRadius: 5
    },
});
