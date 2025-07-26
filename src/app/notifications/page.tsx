import AppLayout from "@/components/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const notifications = [
    { type: 'Upcoming', service: 'Netflix', date: '2024-07-29', status: 'Sent' },
    { type: 'Overdue', service: 'Figma', date: '2024-07-25', status: 'Pending' },
    { type: 'Paid', service: 'Spotify', date: '2024-07-05', status: 'Confirmed' },
    { type: 'Upcoming', service: 'Notion', date: '2024-07-01', status: 'Sent' },
];

export default function NotificationsPage() {
    const getBadgeVariant = (type: string) => {
        switch (type) {
            case 'Upcoming': return 'default';
            case 'Overdue': return 'destructive';
            case 'Paid': return 'secondary';
            default: return 'outline';
        }
    }
    return (
        <AppLayout>
            <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-3xl font-headline">Notifications Log</CardTitle>
                    <CardDescription>A history of all alerts sent for your subscriptions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Type</TableHead>
                                <TableHead>Subscription</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {notifications.map((notif, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <Badge variant={getBadgeVariant(notif.type) as any}>{notif.type}</Badge>
                                    </TableCell>
                                    <TableCell className="font-medium">{notif.service}</TableCell>
                                    <TableCell>{notif.date}</TableCell>
                                    <TableCell>{notif.status}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </AppLayout>
    );
}
