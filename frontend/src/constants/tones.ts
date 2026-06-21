import type { ToneId } from "@/types";
import {
  Briefcase,
  Coffee,
  Heart,
  Smile,
  Laugh,
  Megaphone,
  GraduationCap,
  Building2,
  HandHeart,
  Zap,
  Shield,
  Minus,
  Drama,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

export interface ToneConfig {
  id: ToneId;
  label: string;
  icon: LucideIcon;
  preview: string;
  color: string;
}

export const TONES: ToneConfig[] = [
  {
    id: "formal",
    label: "Formal",
    icon: Briefcase,
    preview: "I would be pleased to assist you with this matter.",
    color: "from-slate-500 to-slate-600",
  },
  {
    id: "casual",
    label: "Casual",
    icon: Coffee,
    preview: "Hey! No worries, I can help you with that.",
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "friendly",
    label: "Friendly",
    icon: Heart,
    preview: "I'm so glad you reached out! I'd love to help.",
    color: "from-rose-500 to-pink-500",
  },
  {
    id: "sarcastic",
    label: "Sarcastic",
    icon: Smile,
    preview: "Oh yes, that's definitely going to solve everything.",
    color: "from-yellow-500 to-amber-600",
  },
  {
    id: "funny",
    label: "Funny",
    icon: Laugh,
    preview: "Well, that's one way to do it! Your call!",
    color: "from-lime-500 to-green-500",
  },
  {
    id: "persuasive",
    label: "Persuasive",
    icon: Megaphone,
    preview: "Imagine achieving your goals faster than ever before.",
    color: "from-red-500 to-rose-600",
  },
  {
    id: "academic",
    label: "Academic",
    icon: GraduationCap,
    preview: "The evidence suggests that this approach demonstrates efficacy.",
    color: "from-indigo-500 to-violet-600",
  },
  {
    id: "professional",
    label: "Professional",
    icon: Building2,
    preview: "I recommend implementing this solution to achieve your objectives.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "empathetic",
    label: "Empathetic",
    icon: HandHeart,
    preview: "I completely understand how challenging this must be for you.",
    color: "from-teal-500 to-emerald-500",
  },
  {
    id: "motivational",
    label: "Motivational",
    icon: Zap,
    preview: "You've got this! Every challenge is an opportunity to grow.",
    color: "from-amber-400 to-yellow-500",
  },
  {
    id: "authoritative",
    label: "Authoritative",
    icon: Shield,
    preview: "This approach requires immediate implementation.",
    color: "from-slate-600 to-slate-800",
  },
  {
    id: "minimalist",
    label: "Minimalist",
    icon: Minus,
    preview: "Done. Results ready. Next steps: review.",
    color: "from-neutral-500 to-neutral-600",
  },
  {
    id: "dramatic",
    label: "Dramatic",
    icon: Drama,
    preview: "The moment has arrived. Everything hangs in the balance.",
    color: "from-purple-600 to-fuchsia-600",
  },
  {
    id: "storytelling",
    label: "Storytelling",
    icon: BookOpen,
    preview: "Picture this: you're standing at the edge of possibility.",
    color: "from-violet-500 to-purple-600",
  },
];

export const TONE_IDS = TONES.map((t) => t.id);
