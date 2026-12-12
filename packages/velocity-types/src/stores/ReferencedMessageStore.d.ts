import { FluxStore, Message } from "..";
import { ReferencedMessageState } from "../../enums";

export interface ReferenceData {
    channel_id: string;
    message_id: string;
    guild_id?: string;
}

export interface ReferencedMessage {
    state: ReferencedMessageState;
    message?: Message;
}

export class ReferencedMessageStore extends FluxStore {
    /** Get message by reference */
    getMessageByReference(reference: ReferenceData | null): ReferencedMessage;

    /** Get message by channel and message ID */
    getMessage(channelId: string, messageId: string): ReferencedMessage;

    /** Get reply IDs for a channel */
    getReplyIdsForChannel(channelId: string): Set<string>;
}
