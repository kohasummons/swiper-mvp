import SwipeCards from "../components/SwipeCards";
import SplashScreen from "../components/SplashScreen";

export default function SwipePage() {
  return (
    <SplashScreen minDuration={2500}>
      <SwipeCards />
    </SplashScreen>
  );
}
