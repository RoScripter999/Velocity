/*
 * Velocity, a modification for Discord's desktop app
 * Copyright (c) 2026 RoScripter999 and contributors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import { getIntlMessage } from "@utils/discord";
import type { ConfirmModalProps, ModalCheckbox, ModalCheckboxProps } from "@velocity-types";
import { findComponentByCodeLazy } from "@webpack";
import { Modal, useLayoutEffect, useRef, useState } from "@webpack/common";

const ModalCheckbox = findComponentByCodeLazy<ModalCheckboxProps>(".actionBarCheckbox", ".MODAL_DONT_SHOW_AGAIN");

// Reimplementation of Discord's ConfirmModal, because they wrapped it in some insane tracking wrapper that makes it hard to webpack find
export function ConfirmModal({
    confirmText,
    cancelText,
    checkboxProps,
    onConfirm,
    onCancel,
    onCloseCallback,
    variant = "critical-primary",
    ...modalProps
}: ConfirmModalProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string>();
    const closeCallback = useRef(onCloseCallback);

    useLayoutEffect(() => {
        closeCallback.current = onCloseCallback;
    }, [onCloseCallback]);

    useLayoutEffect(() => {
        return () => closeCallback.current?.();
    }, []);

    function cancel() {
        onCancel?.();
        modalProps.onClose();
    }

    async function confirm() {
        setError(undefined);
        setLoading(true);
        try {
            await onConfirm?.(setError);
            modalProps.onClose();
        } catch (cause) {
            setLoading(false);
            setError(message => message ?? getIntlMessage("INLINE_NOTICE_GENERIC_ERROR"));
            throw cause;
        }
    }

    return (
        <Modal
            role="alertdialog"
            actions={[
                {
                    text: cancelText ?? getIntlMessage("CANCEL"),
                    variant: "secondary",
                    onClick: cancel
                },
                {
                    text: confirmText,
                    variant: variant,
                    onClick: confirm,
                    disabled: loading,
                    loading
                }
            ]}
            actionBarInput={checkboxProps && <ModalCheckbox {...checkboxProps} />}
            notice={error != null ? { message: error, type: "critical" } : undefined}
            {...modalProps}
        />
    );
}
