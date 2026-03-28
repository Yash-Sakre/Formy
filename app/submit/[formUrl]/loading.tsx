import { RouteLoadingScreen } from "@/components/RouteLoadingScreen";

function LoadingPage() {
  return (
    <RouteLoadingScreen
      title="Loading the form"
      description="Fetching the latest fields so the submission page is ready."
    />
  );
}

export default LoadingPage;
