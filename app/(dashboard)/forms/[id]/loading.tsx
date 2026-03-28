import { RouteLoadingScreen } from "@/components/RouteLoadingScreen";

function LoadingPage() {
  return (
    <RouteLoadingScreen
      compact
      className="min-h-0 border-white/0 bg-transparent p-0 shadow-none"
      title="Loading form analytics"
      description="Pulling submission stats, response history, and share details."
    />
  );
}

export default LoadingPage;
