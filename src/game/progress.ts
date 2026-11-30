export type Progress = {
  version: 1;
  cleared: string[];
  bankedStamps: string[];
};
export type StorageLike = Pick<Storage, "getItem" | "setItem">;
export const PROGRESS_KEY = "super-enrique-world.progress.v1";
const emptyProgress = (): Progress => ({
  version: 1,
  cleared: [],
  bankedStamps: [],
});

export function readProgress(storage: StorageLike): {
  progress: Progress;
  available: boolean;
} {
  let raw: string | null;
  try {
    raw = storage.getItem(PROGRESS_KEY);
  } catch {
    return { progress: emptyProgress(), available: false };
  }
  if (!raw) return { progress: emptyProgress(), available: true };
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { progress: emptyProgress(), available: true };
  }
  if (!value || typeof value !== "object")
    return { progress: emptyProgress(), available: true };
  const parsed = value as Partial<Progress>;
  if (
    parsed.version !== 1 ||
    !Array.isArray(parsed.cleared) ||
    !Array.isArray(parsed.bankedStamps)
  ) {
    return { progress: emptyProgress(), available: true };
  }
  return {
    progress: {
      version: 1,
      cleared: parsed.cleared.filter(
        (id): id is string => typeof id === "string",
      ),
      bankedStamps: parsed.bankedStamps.filter(
        (id): id is string => typeof id === "string",
      ),
    },
    available: true,
  };
}

export function recordClear(
  storage: StorageLike,
  stampIds: Iterable<string>,
): ReturnType<typeof saveClear>;
export function recordClear(
  storage: StorageLike,
  levelId: string,
  stampIds: Iterable<string>,
): ReturnType<typeof saveClear>;
export function recordClear(
  storage: StorageLike,
  levelOrStamps: string | Iterable<string>,
  routeStamps: Iterable<string> = [],
) {
  const levelId =
    typeof levelOrStamps === "string" ? levelOrStamps : "dye-steps";
  const stampIds =
    typeof levelOrStamps === "string" ? routeStamps : levelOrStamps;
  return saveClear(storage, levelId, stampIds);
}

function saveClear(
  storage: StorageLike,
  levelId: string,
  stampIds: Iterable<string>,
) {
  const current = readProgress(storage);
  const progress: Progress = {
    version: 1,
    cleared: [...new Set([...current.progress.cleared, levelId])],
    bankedStamps: [...new Set([...current.progress.bankedStamps, ...stampIds])],
  };
  try {
    storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    return { progress, available: current.available };
  } catch {
    return { progress: current.progress, available: false };
  }
}
