import { FluxStore } from "..";

export type GlobalBannerLeadingAccessory =
    | "none"
    | "voice"
    | "video"
    | "stage"
    | "icon"
    | "image"
    | "wide-image";

export type GlobalBannerType =
    | "critical"
    | "connected"
    | "warning"
    | "expressive"
    | "nitro"
    | "info";

export type GlobalBannerVariant = "promotion" | "status";

export interface GlobalBannerConfig {
    title?: string;
    message: string;
    link?: string;
    primaryAction?: string;
    primaryActionIcon?: boolean;
    secondaryAction?: string;
    leadingAccessory?: GlobalBannerLeadingAccessory;
    variant?: GlobalBannerVariant;
    type?: GlobalBannerType;
    dismissible?: boolean;
    countdown?: boolean;
    countdownAppearance?: "days-left" | "timer";
    countdownShowDays?: boolean;
    countdownShowSeconds?: boolean;
}

export class GlobalBannerPreviewStore extends FluxStore {
    getConfig(): GlobalBannerConfig | null;
    setConfig(config: GlobalBannerConfig | null): void;
}
