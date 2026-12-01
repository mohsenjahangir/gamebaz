import { HStack, Image, RatingGroup, type ImageProps } from "@chakra-ui/react";
import meh from "@/assets/images/meh.png";
import bullEye from "@/assets/images/bullsEye.png";
import thumbsUp from "@/assets/images/thumbsUp.png";

const emojiMap: Record<number, ImageProps> = {
  3: { src: meh, alt: "Average rating" },
  4: { src: bullEye, alt: "Good rating" },
  5: { src: thumbsUp, alt: "Excellent rating" },
};

export default function Rating({ topRate }: { topRate: number }) {
  const colorPalette = topRate > 4 ? "orange" : topRate > 3 ? "yellow" : "red";
  const emoji = emojiMap[topRate];
  return <HStack mt="auto" gap={2}>
    <RatingGroup.Root colorPalette={colorPalette} readOnly count={5} value={topRate} size="sm">
      <RatingGroup.HiddenInput />
      <RatingGroup.Control />
    </RatingGroup.Root>
    {emoji && <Image boxSize="30px" {...emoji} />}
  </HStack>;
}
