import { RouteLoadingScreen } from "@/components/RouteLoadingScreen";

export default function Loading() {
  return (
    <RouteLoadingScreen
      compact
      title="Preparing authentication"
      description="Getting the sign-in experience ready."
    />
  );
}
