import { Chip } from "heroui-native";
import { View } from "react-native";

import { BrandHeroIcon } from "@/components/brand-hero-icon/brand-hero-icon";
import { StandardScrollView } from "@/components/ui/screen-containers/standard-scroll-view";
import { Typography } from "@/components/ui/typography";

const TECH_STACK = ["Expo SDK 55", "React 19", "Tailwind v4", "HeroUI Native", "TypeScript"] as const;

export function HomeScreen() {
  return (
    <StandardScrollView className="flex-1" contentContainerClassName="items-center gap-10 pb-8 pt-12">
      {/* Branding */}
      <View className="items-center gap-6">
        <BrandHeroIcon />
        <View className="items-center gap-2">
          <Typography variant="display" align="center">
            coachAI
          </Typography>
          <Typography variant="small" tone="muted" align="center">
            A production-ready foundation for cross-platform apps.
          </Typography>
        </View>
      </View>

      {/* Tech Stack */}
      <View className="flex-row flex-wrap justify-center gap-2">
        {TECH_STACK.map((tech) => (
          <Chip key={tech} variant="primary" color="default" size="sm">
            {tech}
          </Chip>
        ))}
      </View>

      <Typography variant="caption" tone="muted" align="center">
        Edit src/app/index.tsx to get started
      </Typography>
    </StandardScrollView>
  );
}
