import { RouteLoadingScreen } from "@/components/RouteLoadingScreen";

export default function Loading() {
  return (
    <RouteLoadingScreen
      compact
      className="min-h-0 border-white/0 bg-transparent p-0 shadow-none"
      title="Loading your workspace"
      description="Fetching forms, metrics, and the next dashboard view."
    />
  );
}
