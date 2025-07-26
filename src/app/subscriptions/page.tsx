"use client";

import AppLayout from "@/components/app-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, Search, PlusCircle } from "lucide-react";
import Link from "next/link";

const subscriptions = [
    { id: '1', service: 'Netflix', amount: 1549, date: '2024-08-01', category: 'Entertainment' },
    { id: '2', service: 'Spotify', amount: 299, date: '2024-08-05', category: 'Entertainment' },
    { id: '3', service: 'Notion', amount: 1000, date: '2024-08-10', category: 'Tools' },
    { id: '4', service: 'Vercel', amount: 2000, date: '2024-08-15', category: 'Tools' },
    { id: '5', service: 'Coursera', amount: 3900, date: '2024-08-20', category: 'Learning' },
];

export default function SubscriptionsListPage() {
    return (
        <AppLayout>
            <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <CardTitle className="text-3xl font-headline">Active Subscriptions</CardTitle>
                            <CardDescription>Your complete list of tracked services.</CardDescription>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                             <div className="relative flex-1 sm:flex-initial">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search subscriptions..." className="pl-8 sm:w-[200px] lg:w-[300px] input-glow" />
                            </div>
                            <Button asChild className="btn-glow">
                                <Link href="/add"><PlusCircle className="mr-2 h-4 w-4"/>Add New</Link>
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Service</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Next Billing</TableHead>
                                    <TableHead className="text-right">Amount (Ksh)</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {subscriptions.map((sub) => (
                                    <TableRow key={sub.id} className="hover:bg-muted/10">
                                        <TableCell className="font-medium">{sub.service}</TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{sub.category}</Badge>
                                        </TableCell>
                                        <TableCell>{sub.date}</TableCell>
                                        <TableCell className="text-right">{sub.amount.toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                    <DropdownMenuItem asChild><Link href={`/edit/${sub.id}`} className="cursor-pointer">Edit</Link></DropdownMenuItem>
                                                    <DropdownMenuItem>Pause</DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </AppLayout>
    );
}
