import { DashboardShell } from "@/components/layout/DashboardShell"
import { DashboardStats } from "@/components/dashboard/DashboardStats"
import { RecentComplaints } from "@/components/dashboard/RecentComplaints"
import { NotificationPanel } from "@/components/dashboard/NotificationPanel"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus } from "lucide-react"

export default function StudentDashboard() {
    return (
        <DashboardShell role="student">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <Button asChild>
                    <Link href="/student/report">
                        <Plus className="mr-2 h-4 w-4" /> Report New Issue
                    </Link>
                </Button>
            </div>

            <DashboardStats />

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <RecentComplaints />

                {/* Notification Panel */}
                <NotificationPanel />
            </div>
        </DashboardShell>
    )
}
