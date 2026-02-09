export type CharacterId = 
  | 'waiter'
  | 'manager'
  | 'chef'
  | 'security'
  | 'butler'
  | 'librarian'
  | 'gardener'
  | 'detective';

export type StoryId =
  | "velvet-harbor-case-001"
  | "midnight-manor-case-002"
  | "silent-library-case-003";

export type Story = {
    id: StoryId;
    title: string;
    setting: string;
    timeWindow: string;
    premise: string;
    suspects: {
        id: CharacterId;
        name: string;
        role: string;
        image: string;
    }[];
};

export const STORIES: Story[] = [
    {
        id: "velvet-harbor-case-001",
        title: "The Velvet Harbor",
        setting: "A luxury seaside restaurant during a stormy night.",
        timeWindow: "9:00 PM – 11:30 PM",
        premise: 
            "The renowned food critic Eleanor Voss was found dead in a private dining room. "
            + "The doors were locked from the inside, the lights were flickering, and the staff "
            + "claim they never entered the room after serving dessert. The cause of death was "
            + "poisoning. One of the four staff members present that night is lying.",
        suspects: [
            {id: 'waiter', name: 'Liam Porter', role: 'Head Waiter', image: '/waiter.jpg'},
            { id: "manager", name: "Clara Beaumont", role: "Restaurant Manager", image: "/manager.jpg" },
            { id: "chef", name: "Rafael Moreno", role: "Head Chef", image: "/chef.jpg" },
            { id: "security", name: "Darius Khan", role: "Security Officer", image: "/security.jpg" },
        ]
    },

    {
        id: "midnight-manor-case-002",
        title: "The Midnight Manor",
        setting: "An isolated Victorian mansion during a blackout.",
        timeWindow: "11:00 PM – 1:30 AM",
        premise:
        "The reclusive billionaire Victor Blackwood was found dead in his study. "
        + "The power was cut, the safe was open, and only three people had access. "
        + "One of them murdered him in cold blood.",
        suspects: [
        { id: "butler", name: "Arthur Blythe", role: "Butler", image: "/butler.jpg" },
        { id: "librarian", name: "Marianne Crowe", role: "Private Librarian", image: "/librarian.jpg" },
        { id: "gardener", name: "Elias Rowan", role: "Gardener", image: "/gardener.jpg" },
        ],
    },

    {
        id: "silent-library-case-003",
        title: "The Silent Library",
        setting: "A grand university library after closing hours.",
        timeWindow: "10:00 PM – 12:00 AM",
        premise:
        "A controversial historian was found dead among the restricted archives. "
        + "Only three people were logged inside. One of them killed to protect a secret.",
        suspects: [
        { id: "librarian", name: "Nora Hale", role: "Head Librarian", image: "/librarian2.jpg" },
        { id: "detective", name: "Marcus Vale", role: "Visiting Detective", image: "/detective.jpg" },
        { id: "security", name: "Darius Khan", role: "Night Security", image: "/security2.jpg" },
        ],
    },
]

export function getStory(id: StoryId){
    return STORIES.find((s) => s.id === id);
}