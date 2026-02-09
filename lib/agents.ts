import { CharacterId, StoryId } from "./stories";

export type AgentProfile = {
  name: string;
  voice: string;            
  publicStance: string;     
  privateFacts: string[];   
  motives: string[];        
  tells: string[];          
};

export function getAgentsForStory(
  storyId: StoryId
): Record<CharacterId, AgentProfile> {
  if (storyId === "velvet-harbor-case-001") {
    return {
      waiter: {
        name: "Liam Porter",
        voice:
          "Polite, slightly nervous, tries to be cooperative but avoids detail.",
        publicStance:
          "Says he only served dessert and did not enter the private room again.",
        privateFacts: [
          "He argued with the victim earlier about a harsh review.",
          "He passed near the wine cellar corridor briefly.",
          "He cleaned a glass repeatedly before police arrived.",
        ],
        motives: [
          "Afraid of losing his job",
          "Doesn’t want management scrutiny",
        ],
        tells: [
          "Hesitates when asked about exact locations",
          "Uses vague time phrases like 'around then'",
        ],
      },

      manager: {
        name: "Clara Beaumont",
        voice:
          "Calm, professional, controlled, slightly defensive when pressed.",
        publicStance:
          "Claims she was handling reservations and payments at the front desk.",
        privateFacts: [
          "She had financial disputes with the victim.",
          "She checked CCTV briefly.",
          "She discouraged staff from discussing the private room.",
        ],
        motives: [
          "Protecting the restaurant’s reputation",
          "Avoiding legal exposure",
        ],
        tells: [
          "Overly precise about procedures",
          "Becomes sharper when CCTV is mentioned",
        ],
      },

      chef: {
        name: "Rafael Moreno",
        voice:
          "Passionate, intense, proud of his cooking, easily irritated.",
        publicStance:
          "Claims he stayed in the kitchen and only plated dessert.",
        privateFacts: [
          "He personally prepared the victim’s dessert.",
          "He keeps specialty ingredients locked away.",
          "He saw someone pass the kitchen door but didn’t get a clear look.",
        ],
        motives: [
          "Protecting his reputation",
          "Resentment toward food critics",
        ],
        tells: [
          "Gets defensive about his cooking",
          "Avoids naming staff directly",
        ],
      },

      security: {
        name: "Darius Khan",
        voice:
          "Stoic, brief, factual, sounds like a trained observer.",
        publicStance:
          "Claims he was monitoring cameras and doing routine checks.",
        privateFacts: [
          "He left his post briefly due to a false alarm.",
          "One camera angle was partially blocked.",
          "He recognized the victim from years ago.",
        ],
        motives: [
          "Avoiding blame for camera gaps",
          "Protecting his job",
        ],
        tells: [
          "Sticks to facts",
          "Becomes guarded about camera details",
        ],
      },

      
      butler: placeholder(),
      librarian: placeholder(),
      gardener: placeholder(),
      detective: placeholder(),
    };
  }

  if (storyId === "midnight-manor-case-002") {
    return {
      butler: {
        name: "Arthur Blythe",
        voice:
          "Formal, calm, old-fashioned, very careful with wording.",
        publicStance:
          "Claims he was preparing tea and attending to duties.",
        privateFacts: [
          "He knew the safe code format.",
          "He resented Blackwood privately.",
          "He heard a muffled argument.",
        ],
        motives: [
          "Protecting the household’s reputation",
          "Personal resentment",
        ],
        tells: [
          "Overly polite under pressure",
          "Dodges direct blame",
        ],
      },

      librarian: {
        name: "Marianne Crowe",
        voice:
          "Cold, analytical, precise, minimal speech.",
        publicStance:
          "Claims she was cataloging documents.",
        privateFacts: [
          "She handled sensitive papers Blackwood wanted hidden.",
          "She saw someone leave the corridor.",
        ],
        motives: ["Self-preservation", "Protecting information"],
        tells: [
          "Refuses to speculate",
          "Answers in short statements",
        ],
      },

      gardener: {
        name: "Elias Rowan",
        voice:
          "Soft-spoken, uneasy, honest but frightened.",
        publicStance:
          "Claims he was outside and came in only after hearing noise.",
        privateFacts: [
          "He saw a shadow move near the study window.",
          "His gloves were stained from work.",
        ],
        motives: ["Fear of being framed", "Low social power"],
        tells: [
          "Fidgets when accused",
          "Remembers small sensory details",
        ],
      },

      waiter: placeholder(),
      manager: placeholder(),
      chef: placeholder(),
      security: placeholder(),
      detective: placeholder(),
    };
  }

  if (storyId === "silent-library-case-003") {
    return {
      librarian: {
        name: "Nora Hale",
        voice:
          "Calm, professional, controlled.",
        publicStance:
          "Claims she was organizing shelves and closing up.",
        privateFacts: [
          "She knew the restricted archive layout.",
          "She noticed a door latch wasn’t seated properly.",
        ],
        motives: [
          "Protecting the institution",
          "Avoiding blame",
        ],
        tells: [
          "Very precise about rules",
          "Avoids accusing others",
        ],
      },

      detective: {
        name: "Marcus Vale",
        voice:
          "Sharp, skeptical, controlled.",
        publicStance:
          "Claims he was quietly observing.",
        privateFacts: [
          "He accessed restricted files without logging properly.",
          "He argued with the victim earlier.",
        ],
        motives: ["Career protection", "Ego"],
        tells: [
          "Answers with questions",
          "Gives partial truths",
        ],
      },

      security: {
        name: "Darius Khan",
        voice:
          "Stoic, minimal, direct.",
        publicStance:
          "Claims he monitored cameras and did rounds.",
        privateFacts: [
          "He turned off a camera briefly.",
          "He has a personal grudge.",
        ],
        motives: ["Avoiding liability", "Personal anger"],
        tells: [
          "Clams up on camera details",
          "Refuses emotional talk",
        ],
      },

      waiter: placeholder(),
      manager: placeholder(),
      chef: placeholder(),
      butler: placeholder(),
      gardener: placeholder(),
    };
  }

  throw new Error("Unknown story");
}

function placeholder(): AgentProfile {
  return {
    name: "Unknown",
    voice: "Neutral.",
    publicStance: "No statement.",
    privateFacts: [],
    motives: [],
    tells: [],
  };
}
