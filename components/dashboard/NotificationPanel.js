"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, XCircle, BellRing } from "lucide-react"

// Mock Data - Only Resolved or Rejected
const notifications = [
    { id: 2, title: "AC Repair Request", status: "Resolved", time: "Yesterday", message: "Maintenance completed successfully." },
    { id: 3, title: "Water Leakage", status: "Rejected", time: "2 days ago", message: "Issue duplicate of #1022." },
    { id: 4, title: "Broken Table", status: "Resolved", time: "Last week", message: "Furniture replaced." },
]

export function NotificationPanel() {
    return (
        <Card className="col-span-1 border-l-4 border-l-primary shadow-md bg-secondary/20">
            <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold flex items-center gap-2 text-foreground">
                    <BellRing className="w-4 h-4 text-primary" />
                    Updates
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {notifications.length > 0 ? (
                        notifications.map((notif) => (
                            <div key={notif.id} className="flex gap-3 items-start p-3 rounded-lg bg-background border shadow-sm transition-all hover:shadow-md">
                                <div className="mt-0.5">
                                    {notif.status === 'Resolved' ? (
                                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    ) : (
                                        <XCircle className="w-5 h-5 text-red-500" />
                                    )}
                                </div>
                                <div className="space-y-1 flex-1">
                                    <div className="flex justify-between items-start">
                                        <p className="text-sm font-medium leading-none">{notif.title}</p>
                                        <span className="text-[10px] text-muted-foreground whitespace-nowrap ml-2">{notif.time}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground line-clamp-2">
                                        {notif.message}
                                    </p>
                                    <p className={`text-[10px] font-bold uppercase tracking-wider ${notif.status === 'Resolved' ? 'text-green-600' : 'text-red-600'}`}>
                                        {notif.status}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-6 text-muted-foreground text-sm">
                            No resolved or rejected updates yet.
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
