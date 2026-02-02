"use client"

import { createContext, useContext, useState, useEffect, useRef } from "react"

const ComplaintContext = createContext()

// Initial Mock Data
const INITIAL_COMPLAINTS = [
    {
        id: "COM-1025",
        title: "Broken Projector in Lecture Hall A",
        category: "Maintenance",
        description: "The projector in room 302 is flickering. Interrupts lectures.",
        status: "Pending",
        priority: "High",
        location: "Lecture Block A, Room 302",
        reportedBy: "Rakshit Yadav",
        studentId: "2023CSB101",
        email: "rakshit.y@university.edu",
        phone: "+91 98765 43210",
        date: "2023-10-25",
        timeline: [
            { title: "Complaint Reported", date: "2023-10-25", description: "Issue submitted by student.", status: "done" }
        ],
        images: ["https://placehold.co/600x400?text=Projector+Issue"],
        comments: [],
        feedback: null
    },
    {
        id: "COM-1024",
        title: "Water Leakage near Library",
        category: "Water Supply",
        description: "Large puddle forming near the entrance.",
        status: "In Progress",
        priority: "Medium",
        location: "Central Library, 2nd Floor",
        reportedBy: "Sarah M.",
        studentId: "2023LIB002",
        email: "sarah.m@university.edu",
        phone: "+91 98765 43211",
        date: "2023-10-24",
        assignee: "Maintenance Team A",
        timeline: [
            { title: "Complaint Reported", date: "2023-10-24", description: "Issue submitted.", status: "done" },
            { title: "Acknowledged", date: "2023-10-24", description: "Maintenance team notified.", status: "done" }
        ],
        images: [],
        comments: [
            { author: "Admin", date: "2023-10-24", text: "Assigned to maintenance team for immediate action." }
        ]
    },
    {
        id: "COM-1023",
        title: "Wifi Not Working in Hostel",
        category: "Wi-Fi",
        description: "No connectivity on the 3rd floor.",
        status: "Resolved",
        priority: "High",
        location: "Boys Hostel H3",
        reportedBy: "Rahul K.",
        studentId: "2023HOS103",
        email: "rahul.k@university.edu",
        phone: "+91 98765 43212",
        date: "2023-10-22",
        assignee: "IT Department",
        timeline: [
            { title: "Complaint Reported", date: "2023-10-22", description: "Issue submitted.", status: "done" },
            { title: "Resolved", date: "2023-10-23", description: "Router replaced.", status: "done" }
        ],
        images: [],
        comments: [
            { author: "IT Admin", date: "2023-10-23", text: "Router was faulty. Replaced with new unit." }
        ]
    },
    {
        id: "COM-1022",
        title: "AC Not Cooling in Lab 2",
        category: "Electricity",
        description: "Air conditioning unit not functioning properly.",
        status: "Resolved",
        priority: "Medium",
        location: "CS Department, Lab 2",
        reportedBy: "Priya S.",
        studentId: "2023CS104",
        email: "priya.s@university.edu",
        phone: "+91 98765 43213",
        date: "2023-10-18",
        assignee: "Electrical Team",
        timeline: [
            { title: "Complaint Reported", date: "2023-10-18", description: "Issue submitted.", status: "done" },
            { title: "Resolved", date: "2023-10-19", description: "AC serviced and filter cleaned.", status: "done" }
        ],
        images: [],
        comments: []
    }
]

export function ComplaintProvider({ children }) {
    const [complaints, setComplaints] = useState([])
    const [loading, setLoading] = useState(true)
    const isInitialMount = useRef(true)

    // Load from LocalStorage or Init
    useEffect(() => {
        const stored = localStorage.getItem("complaints_data")
        if (stored) {
            setComplaints(JSON.parse(stored))
        } else {
            setComplaints(INITIAL_COMPLAINTS)
            localStorage.setItem("complaints_data", JSON.stringify(INITIAL_COMPLAINTS))
        }
        setLoading(false)
    }, [])

    // Sync to LocalStorage (skip on initial mount to prevent infinite loop)
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false
            return
        }

        if (!loading && complaints.length > 0) {
            localStorage.setItem("complaints_data", JSON.stringify(complaints))
        }
    }, [complaints, loading])

    const addComplaint = (newComplaint) => {
        const id = `COM-${1026 + complaints.length}`
        const timestamp = new Date().toISOString().split('T')[0]
        const complaint = {
            ...newComplaint,
            id,
            status: "Pending",
            priority: newComplaint.priority || "Medium",
            date: timestamp,
            timeline: [
                { title: "Complaint Reported", date: timestamp, description: "Issue submitted by student.", status: "done" }
            ],
            comments: [],
            feedback: null
        }
        setComplaints(prev => [complaint, ...prev])
        return id
    }

    const updateStatus = (id, status, notes = "") => {
        setComplaints(prev => prev.map(comp => {
            if (comp.id === id) {
                const newTimeline = [...(comp.timeline || [])]
                const timestamp = new Date().toISOString().split('T')[0]

                if (status === 'In Progress') {
                    newTimeline.push({
                        title: "In Progress",
                        date: timestamp,
                        description: "Status changed to In Progress.",
                        status: "done"
                    })
                } else if (status === 'Resolved') {
                    newTimeline.push({
                        title: "Issue Resolved",
                        date: timestamp,
                        description: notes || "Issue fixed.",
                        status: "done"
                    })
                } else if (status === 'Rejected') {
                    newTimeline.push({
                        title: "Complaint Rejected",
                        date: timestamp,
                        description: notes || "Issue rejected.",
                        status: "done"
                    })
                } else if (status === 'Closed') {
                    newTimeline.push({
                        title: "Closed",
                        date: timestamp,
                        description: "Ticket closed.",
                        status: "done"
                    })
                }

                return { ...comp, status, timeline: newTimeline, resolutionNotes: notes }
            }
            return comp
        }))
    }

    const updatePriority = (id, priority) => {
        setComplaints(prev => prev.map(comp => {
            if (comp.id === id) {
                const newTimeline = [...(comp.timeline || [])]
                const timestamp = new Date().toISOString().split('T')[0]
                newTimeline.push({
                    title: "Priority Updated",
                    date: timestamp,
                    description: `Priority changed to ${priority}.`,
                    status: "done"
                })
                return { ...comp, priority, timeline: newTimeline }
            }
            return comp
        }))
    }

    const addComment = (id, author, text) => {
        setComplaints(prev => prev.map(comp => {
            if (comp.id === id) {
                const timestamp = new Date().toISOString().split('T')[0]
                const newComments = [...(comp.comments || []), { author, date: timestamp, text }]
                return { ...comp, comments: newComments }
            }
            return comp
        }))
    }

    const addTimelineEvent = (id, event) => {
        setComplaints(prev => prev.map(comp => {
            if (comp.id === id) {
                const newTimeline = [...(comp.timeline || [])]
                const timestamp = new Date().toISOString().split('T')[0]
                newTimeline.push({
                    title: event.title,
                    date: timestamp,
                    description: event.description,
                    stage: event.stage || "Update", // Default stage
                    status: "done"
                })
                return { ...comp, timeline: newTimeline }
            }
            return comp
        }))
    }

    const submitFeedback = (id, feedbackData) => {
        setComplaints(prev => prev.map(comp => {
            if (comp.id === id) {
                return { ...comp, feedback: feedbackData }
            }
            return comp
        }))
    }

    const getComplaint = (id) => complaints.find(c => c.id === id)

    return (
        <ComplaintContext.Provider value={{
            complaints,
            addComplaint,
            updateStatus,
            updatePriority,
            addComment,
            addTimelineEvent,
            submitFeedback,
            getComplaint,
            loading
        }}>
            {children}
        </ComplaintContext.Provider>
    )
}

export const useComplaints = () => useContext(ComplaintContext)
