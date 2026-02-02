"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Activity, Mail, Tag, Hash } from "lucide-react"

const recentActivities = [
    {
        id: "COM-1024",
        category: "Electrical",
        email: "akash.v@university.edu",
        status: "Pending",
        time: "10 min ago"
    },
    {
        id: "COM-1023",
        category: "Infrastructure",
        email: "john.doe@university.edu",
        status: "In Progress",
        time: "2 hours ago"
    },
    {
        id: "COM-1022",
        category: "Sanitation",
        email: "sarah.m@university.edu",
        status: "Resolved",
        time: "5 hours ago"
    },
    {
        id: "COM-1021",
        category: "IT / Network",
        email: "rahul.k@university.edu",
        status: "Rejected",
        time: "1 day ago"
    },
    {
        id: "COM-1020",
        category: "Plumbing",
        email: "priya.s@university.edu",
        status: "Resolved",
        time: "1 day ago"
    }
]

function getStatusColor(status) {
    switch (status) {
        case "Resolved": return "bg-green-100 text-green-700 hover:bg-green-100/80";
        case "Rejected": return "bg-red-100 text-red-700 hover:bg-red-100/80";
        case "In Progress": return "bg-blue-100 text-blue-700 hover:bg-blue-100/80";
        default: return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100/80";
    }
}

export function AdminRecentActivity() {
    return (
        <Card className="col-span-1 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-medium flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Recent Complaints Activities
                </CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[120px]">
                                <span className="flex items-center gap-1"><Hash className="w-3 h-3" /> Code</span>
                            </TableHead>
                            <TableHead>
                                <span className="flex items-center gap-1"><Tag className="w-3 h-3" /> Category</span>
                            </TableHead>
                            <TableHead>
                                <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> Submitted By (Email)</span>
                            </TableHead>
                            <TableHead className="text-right">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentActivities.map((activity) => (
                            <TableRow key={activity.id}>
                                <TableCell className="font-medium font-mono text-xs">{activity.id}</TableCell>
                                <TableCell>
                                    <span className="inline-flex items-center px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
                                        {activity.category}
                                    </span>
                                </TableCell>
                                <TableCell className="text-muted-foreground text-sm">{activity.email}</TableCell>
                                <TableCell className="text-right">
                                    <Badge className={`${getStatusColor(activity.status)} border-0`}>
                                        {activity.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
