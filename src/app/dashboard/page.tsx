import AppLayout from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, List, Calendar, ArrowRight } from 'lucide-react';
import SubscriptionsPieChart from '@/components/subscriptions-pie-chart';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const upcomingSubscriptions = [
    { name: 'Netflix', due: '2024-08-01', amount: 1549 },
    { name: 'Spotify', due: '2024-08-05', amount: 299 },
    { name: 'Notion', due: '2024-08-10', amount: 1000 },
  ];

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <header>
          <h1 className="text-4xl font-bold font-headline">Welcome back, Agent</h1>
          <p className="text-muted-foreground">Here's your mission debrief for subscriptions.</p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:border-primary/50 transition-colors bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Monthly Spend</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Ksh 4,500</div>
              <p className="text-xs text-muted-foreground">+2.1% from last month</p>
            </CardContent>
          </Card>
          <Card className="hover:border-primary/50 transition-colors bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
              <List className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+2 since last month</p>
            </CardContent>
          </Card>
          <Card className="hover:border-primary/50 transition-colors bg-card/80 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Due Subscription</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Netflix</div>
              <p className="text-xs text-muted-foreground">In 3 days - Ksh 1,549</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <Card className="lg:col-span-3 hover:border-primary/50 transition-colors bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Spending by Category</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <SubscriptionsPieChart />
            </CardContent>
          </Card>
          <Card className="lg:col-span-2 hover:border-primary/50 transition-colors bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Upcoming Renewals</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingSubscriptions.map((sub) => (
                    <TableRow key={sub.name}>
                      <TableCell className="font-medium">{sub.name}</TableCell>
                      <TableCell>Ksh {sub.amount}</TableCell>
                      <TableCell>{sub.due}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <Button variant="link" asChild className="mt-4 p-0 h-auto text-primary">
                <Link href="/subscriptions">View all <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
