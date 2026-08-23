import WatchChapter from "./WatchChapter";
import { watchById } from "../data/watches";

export default function NoirSection({ onOpen }) {
  return <WatchChapter watch={watchById("noir-02")} onOpen={onOpen} reverse />;
}
