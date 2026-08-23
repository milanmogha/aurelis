import WatchChapter from "./WatchChapter";
import { watchById } from "../data/watches";

export default function AtlasSection({ onOpen }) {
  return <WatchChapter watch={watchById("atlas-01")} onOpen={onOpen} />;
}
