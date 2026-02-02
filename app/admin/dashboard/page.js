import { DashboardShell } from "@/components/layout/DashboardShell"
import { AdminRecentActivity } from "@/components/dashboard/AdminRecentActivity"
import { AdminDashboardStats } from "@/components/dashboard/AdminDashboardStats"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
    return (
        <DashboardShell role="admin">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Authority Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <Button>Download Reports</Button>
                </div>
            </div>

            {/* Dashboard Stats */}
            <div className="mb-6">
                <AdminDashboardStats />
            </div>

            {/* Recent Activity Feed */}
            <div className="mb-6">
                <AdminRecentActivity />
            </div>


            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-7">
                    <CardHeader>
                        <CardTitle>Priority Action Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-muted-foreground text-sm">
                            Table of high priority complaints would go here...
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardShell>
    )
}
