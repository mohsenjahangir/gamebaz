import { Card, Skeleton, SkeletonText } from "@chakra-ui/react";

export default function GameCardSkeleton() {
  return <Card.Root h="full" overflow="hidden">
    <Skeleton height="180px" />
    <Card.Body gap={4}><SkeletonText noOfLines={2} /><Skeleton height="18px" width="40%" /></Card.Body>
  </Card.Root>;
}
