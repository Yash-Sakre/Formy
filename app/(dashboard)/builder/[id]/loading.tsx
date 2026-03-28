import { RouteLoadingScreen } from "@/components/RouteLoadingScreen";

function LoadingPage() {
  return (
    <RouteLoadingScreen
      compact
      className="min-h-0 border-white/0 bg-transparent p-0 shadow-none"
      title="Opening the form builder"
      description="Loading components, canvas state, and form configuration."
    />
  );
}

export default LoadingPage;
