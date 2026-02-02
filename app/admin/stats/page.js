"use client"

import { DashboardShell } from "@/components/layout/DashboardShell"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell } from "recharts"
import { CheckCircle2, XCircle, Clock, AlertTriangle } from "lucide-react"

const categoryData = [
    { name: "Electrical", resolved: 40, unresolved: 10, rejected: 5 },
    { name: "Plumbing", resolved: 25, unresolved: 5, rejected: 2 },
    { name: "Infrastructure", resolved: 30, unresolved: 15, rejected: 8 },
    { name: "Sanitation", resolved: 45, unresolved: 5, rejected: 3 },
    { name: "IT/Network", resolved: 50, unresolved: 8, rejected: 1 },
]

const statusDistribution = [
    { name: "Resolved", value: 190, color: "#22c55e" },
    { name: "In Progress", value: 43, color: "#f59e0b" },
    { name: "Rejected", value: 19, color: "#ef4444" },
]

export default function AdminStatsPage() {
    return (
        <DashboardShell role="admin">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Statistics & Analytics</h1>
                <p className="text-muted-foreground mt-1">Comprehensive breakdown of campus issues and resolution performance.</p>
            </div>

            {/* Summary Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Resolved</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">190</div>
                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">In Progress</CardTitle>
                        <Clock className="h-4 w-4 text-amber-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">43</div>
                        <p className="text-xs text-muted-foreground">Active issues</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Rejected</CardTitle>
                        <XCircle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">19</div>
                        <p className="text-xs text-muted-foreground">Duplicate or invalid</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">5</div>
                        <p className="text-xs text-muted-foreground">Require immediate attention</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mb-8">
                {/* Category Breakdown Chart */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Category Performance</CardTitle>
                        <CardDescription>Resolution metrics across different departments</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={categoryData}>
                                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Legend />
                                <Bar dataKey="resolved" name="Resolved" fill="#22c55e" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="unresolved" name="Unresolved" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="rejected" name="Rejected" fill="#ef4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Status Distribution Chart */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Overall Status</CardTitle>
                        <CardDescription>Current state of all reported issues</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={350}>
                            <PieChart>
                                <Pie
                                    data={statusDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {statusDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </DashboardShell>
    )
}
