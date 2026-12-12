/*
 * Velocity, a modification for Discord's desktop app
 * Copyright (c) 2025 RoScripter999 and contributors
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

import { Flex } from "@components/Flex";
import { useAuthorizationStore } from "@plugins/decor/lib/stores/AuthorizationStore";
import { useCurrentUserDecorationsStore } from "@plugins/decor/lib/stores/CurrentUserDecorationsStore";
import { useUserDecorAvatarDecoration } from "@plugins/decor/lib/stores/UsersDecorationsStore";
import { cl } from "@plugins/decor/ui";
import { DecorationTilePreview, ProfileEditorSection } from "@plugins/decor/ui/components";
import { openChangeDecorationModal } from "@plugins/decor/ui/modals/ChangeDecorationModal";
import { findComponentByCodeLazy } from "@webpack";
import { Buttons, useEffect, UserStore } from "@webpack/common";

const CustomizationSection = findComponentByCodeLazy(".DESCRIPTION", "hasBackground:");
const ProfileEditorTile = findComponentByCodeLazy<any>("showOverlayOnHover:", "isHoveringOrFocusing");

export interface DecorSectionProps {
    hideTitle?: boolean;
    hideDivider?: boolean;
    noMargin?: boolean;
}

export default function DecorSection({ hideTitle = false, hideDivider = false, noMargin = false }: DecorSectionProps) {
    const authorization = useAuthorizationStore();
    const { selectedDecoration, select: selectDecoration, fetch: fetchDecorations } = useCurrentUserDecorationsStore();

    useEffect(() => {
        if (authorization.isAuthorized()) fetchDecorations();
    }, [authorization.token]);

    return <CustomizationSection
        title={!hideTitle && "Decor"}
        hasBackground={true}
        hideDivider={hideDivider}
        className={noMargin && cl("section-remove-margin")}
    >
        <Flex flexWrap="wrap" gap={4}>
            <Buttons.Button
                text="Change Decoration"
                size="sm"
                onClick={() => {
                    if (!authorization.isAuthorized()) {
                        authorization.authorize().then(openChangeDecorationModal).catch(() => { });
                    } else openChangeDecorationModal();
                }}
            />
            {selectedDecoration && authorization.isAuthorized() && <Buttons.Button
                onClick={() => selectDecoration(null)}
                variant="secondary"
                text="Remove Decoration"
                size="sm"
            />
            }
        </Flex>
    </CustomizationSection>;
}

export function DecorProfileEditorSection() {
    const authorization = useAuthorizationStore();
    const { selectedDecoration, select: selectDecoration, fetch: fetchDecorations } = useCurrentUserDecorationsStore();

    useEffect(() => {
        if (authorization.isAuthorized()) {
            fetchDecorations();
        }
    }, [authorization.token]);

    function changeDecoration() {
        if (!authorization.isAuthorized()) {
            authorization.authorize().then(openChangeDecorationModal).catch(() => { });
        } else {
            openChangeDecorationModal();
        }
    }

    const user = UserStore.getCurrentUser();
    const currentDecoration = useUserDecorAvatarDecoration(user);

    function removeDecoration() {
        if (!authorization.isAuthorized()) {
            authorization.authorize().then(() => selectDecoration(null)).catch(() => { });
        } else {
            selectDecoration(null);
        }
    }

    const affordance = currentDecoration != null
        ? { onClick: removeDecoration, type: "remove", accessibleLabel: "Remove Decor decoration" }
        : "add";

    return (
        <ProfileEditorSection heading="Decor">
            <ProfileEditorTile
                affordance={affordance}
                variant="square"
                onClick={changeDecoration}
                fieldA11yLabel="Decor"
                editButtonA11yLabel="Change Decor decoration"
                currentValueA11yLabel={selectedDecoration?.alt ?? (currentDecoration != null ? "Decor decoration" : "None")}
                aria-haspopup="dialog"
                renderPreview={(isInteracting: boolean) => (
                    <DecorationTilePreview
                        user={user}
                        isEmpty={false}
                        isPreviewingMainProfileFallback={false}
                        hasPendingChange={true}
                        avatarDecorationPreview={currentDecoration}
                        isInteracting={isInteracting}
                    />
                )}
            />
        </ProfileEditorSection>
    );
}
