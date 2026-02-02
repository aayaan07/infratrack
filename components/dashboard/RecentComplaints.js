import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"

// Mock Data
const complaints = [
    {
        id: "COM-1023",
        title: "Broken Projector in Lecture Hall A",
        category: "Infrastructure",
        status: "Pending",
        date: "2 hours ago",
        location: "Lecture Block A, Room 302"
    },
    {
        id: "COM-1022",
        title: "Water Leakage near Library",
        category: "Plumbing",
        status: "In Progress",
        date: "Yesterday",
        location: "Central Library, 2nd Floor"
    },
    {
        id: "COM-1021",
        title: "Wifi Not Working in Hostel",
        category: "IT / Network",
        status: "Resolved",
        date: "2 days ago",
        location: "Boys Hostel H3"
    },
]

function StatusBadge({ status }) {
    const styles = {
        "Pending": "bg-amber-100 text-amber-700 hover:bg-amber-100/80 border-amber-200",
        "In Progress": "bg-blue-100 text-blue-700 hover:bg-blue-100/80 border-blue-200",
        "Resolved": "bg-green-100 text-green-700 hover:bg-green-100/80 border-green-200",
    }
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status] || "bg-gray-100 text-gray-800"}`}>
            {status}
        </span>
    )
}

export function RecentComplaints() {
    return (
        <Card className="col-span-1 lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>
                        You have 2 ongoing complaints.
                    </CardDescription>
                </div>
                <Button asChild size="sm" variant="outline">
                    <Link href="/student/complaints">
                        View All <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {complaints.map((complaint) => (
                        <div key={complaint.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                            <div className="space-y-1">
                                <p className="font-medium leading-none">{complaint.title}</p>
                                <div className="flex items-center text-xs text-muted-foreground gap-2">
                                    <span>{complaint.id}</span>
                                    <span>•</span>
                                    <span className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {complaint.location}
                                    </span>
                                </div>
                                <div className="mt-1">
                                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-secondary/50 text-secondary-foreground border border-border">
                                        {complaint.category}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <StatusBadge status={complaint.status} />
                                <span className="text-xs text-muted-foreground">{complaint.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
