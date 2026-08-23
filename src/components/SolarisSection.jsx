import WatchChapter from "./WatchChapter";
import { watchById } from "../data/watches";

export default function SolarisSection({ onOpen }) {
  return <WatchChapter watch={watchById("solaris-03")} onOpen={onOpen} />;
}
