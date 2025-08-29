/*
import ShootingOverview from "./ShootingOverview";

function App() {
  return (
    <div>
      <ShootingOverview />
    </div>
  );
}

export default App;
*/
import NewsViewer from "./NewsViewer";
export default function App() {
  return <NewsViewer newsUrl="/stories/index.json" pageBgClassName="bg-blue-50" />;
}
