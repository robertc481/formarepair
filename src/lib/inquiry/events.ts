import type { CooperationModelId, DurationId } from "@/content/services";

export const SERVICE_SELECTION_EVENT = "forma:select-service";

export type ServiceSelectionDetail = {
  modelId: CooperationModelId;
  durationId?: DurationId;
};

export function emitServiceSelection(detail: ServiceSelectionDetail) {
  window.dispatchEvent(
    new CustomEvent<ServiceSelectionDetail>(SERVICE_SELECTION_EVENT, { detail }),
  );
}
