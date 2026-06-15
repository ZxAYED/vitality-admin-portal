export type ChatPresence = "online" | "offline";

export interface ChatParticipant {
    id: string;
    name: string;
    role: string;
    avatarImage: string;
    presence: ChatPresence;
}

export interface ChatMessage {
    id: string;
    senderId: string;
    text: string;
    time: string;
    delivered?: boolean;
}

export interface ChatConversation {
    id: string;
    participant: ChatParticipant;
    preview: string;
    time: string;
    unreadCount: number;
    messages: ChatMessage[];
}

export const currentChatUser: ChatParticipant = {
    id: "doctor-me",
    name: "Dr. Sarah Chen",
    role: "Cardiology",
    avatarImage: "/images/profile.svg",
    presence: "online",
};

export const messageFilterOptions = [
    { label: "Today", value: "today" },
    { label: "Unread", value: "unread" },
] as const;

export const messageConversations: ChatConversation[] = [
    {
        id: "chat-1",
        participant: {
            id: "sarah-jenkins",
            name: "Dr. Sarah Jenkins",
            role: "Cardiology",
            avatarImage: "/temp/Ellipse 2.svg",
            presence: "online",
        },
        preview: "I have reviewed the ECG result...",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-1",
                senderId: "doctor-me",
                text: "Hi Dr. Jenkins, did you get a chance to look at James Wilson's ECG?",
                time: "10:30am",
                delivered: true,
            },
            {
                id: "m-2",
                senderId: "sarah-jenkins",
                text: "Yes, I just reviewed them.",
                time: "10:31am",
            },
            {
                id: "m-3",
                senderId: "sarah-jenkins",
                text: "I have reviewed the ECG results for James. Everything looks stable for now, but we should monitor his BP closely.",
                time: "10:33am",
            },
            {
                id: "m-4",
                senderId: "doctor-me",
                text: "Okay then, I will inform him about this issue.",
                time: "10:39am",
                delivered: true,
            },
        ],
    },
    {
        id: "chat-2",
        participant: {
            id: "marvin",
            name: "Dr. Marvin McKinney",
            role: "Cardiology",
            avatarImage: "/temp/Ellipse 2 (1).svg",
            presence: "offline",
        },
        preview: "I have reviewed the ECG result...",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-5",
                senderId: "marvin",
                text: "I have reviewed the ECG result. No acute findings for now.",
                time: "10:42am",
            },
        ],
    },
    {
        id: "chat-3",
        participant: {
            id: "wade",
            name: "Dr. Wade Warren",
            role: "Neurology",
            avatarImage: "/temp/Ellipse 2 (2).svg",
            presence: "online",
        },
        preview: "Thanks for the referral.",
        time: "10:42am",
        unreadCount: 2,
        messages: [
            {
                id: "m-6",
                senderId: "wade",
                text: "Thanks for the referral.",
                time: "10:42am",
            },
        ],
    },
    {
        id: "chat-4",
        participant: {
            id: "ralph",
            name: "Dr. Ralph Edwards",
            role: "Orthopedics",
            avatarImage: "/temp/Ellipse 2 (2).svg",
            presence: "online",
        },
        preview: "I reviewed the latest referral details.",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-7",
                senderId: "ralph",
                text: "I reviewed the latest referral details. Please send the mobility report as well.",
                time: "10:42am",
            },
        ],
    },
    {
        id: "chat-5",
        participant: {
            id: "leslie",
            name: "Dr. Leslie Alexander",
            role: "General Practice",
            avatarImage: "/temp/Ellipse 2 (3).svg",
            presence: "offline",
        },
        preview: "Please add the most recent notes to the case.",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-8",
                senderId: "leslie",
                text: "Please add the most recent notes to the case before we proceed.",
                time: "10:42am",
            },
        ],
    },
    {
        id: "chat-6",
        participant: {
            id: "courtney",
            name: "Dr. Courtney Henry",
            role: "Cardiology",
            avatarImage: "/temp/Ellipse 2 (3).svg",
            presence: "online",
        },
        preview: "I have reviewed the ECG result...",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-9",
                senderId: "courtney",
                text: "I have reviewed the ECG result. Please share the updated symptoms sheet.",
                time: "10:42am",
            },
        ],
    },
    {
        id: "chat-7",
        participant: {
            id: "ronald",
            name: "Dr. Ronald Richards",
            role: "Cardiology",
            avatarImage: "/temp/Ellipse 2 (4).svg",
            presence: "offline",
        },
        preview: "I have reviewed the ECG result...",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-10",
                senderId: "ronald",
                text: "The patient can continue the current medication plan.",
                time: "10:42am",
            },
        ],
    },
    {
        id: "chat-8",
        participant: {
            id: "jacob",
            name: "Dr. Jacob Jones",
            role: "Cardiology",
            avatarImage: "/temp/Ellipse 2 (5).svg",
            presence: "offline",
        },
        preview: "I have reviewed the ECG result...",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-11",
                senderId: "jacob",
                text: "I have reviewed the ECG result. Continue observation for the next 24 hours.",
                time: "10:42am",
            },
        ],
    },
    {
        id: "chat-9",
        participant: {
            id: "jerome",
            name: "Dr. Jerome Bell",
            role: "Cardiology",
            avatarImage: "/temp/Ellipse 2 (6).svg",
            presence: "online",
        },
        preview: "I have reviewed the ECG result...",
        time: "10:42am",
        unreadCount: 0,
        messages: [
            {
                id: "m-12",
                senderId: "jerome",
                text: "I have reviewed the ECG result. Rhythm remains stable.",
                time: "10:42am",
            },
        ],
    },
];
