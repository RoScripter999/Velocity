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

import ErrorBoundary from "@components/ErrorBoundary";
import { openUserProfile } from "@utils/discord";
import { classes } from "@utils/misc";
import { areStatesTheSame } from "@utils/react";
import { findComponentByCodeLazy, findCssClassesLazy } from "@webpack";
import { Clickable, PresenceStore, UserStore, useState, useStateFromStores } from "@webpack/common";

// This component is not exported

const PeopleListClasses = findCssClassesLazy("peopleListItem", "activeDivider");
const UserInfo = findComponentByCodeLazy("showAccountIdentifier:", "onlyAnimateOnHoverOrFocus:");
const ActivityStatus = findComponentByCodeLazy('"ActivityStatus"', "hasCustomStatusText:");

export const UserRow = ErrorBoundary.wrap(({ id }: { id: string; }) => {
    const [hovered, setHovered] = useState(false);
    const { user, status, isMobile, activities } = useStateFromStores(
        [UserStore, PresenceStore],
        () => ({
            user: UserStore.getUser(id),
            status: PresenceStore.getStatus(id),
            isMobile: PresenceStore.isMobileOnline(id),
            activities: PresenceStore.getActivities(id)
        }),
        [id],
        areStatesTheSame
    );

    if (!user) {
        return null;
    }

    return (
        <Clickable
            className={classes(PeopleListClasses.peopleListItem, "vc-gp-user-row")}
            onClick={() => openUserProfile(id)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <UserInfo
                user={user}
                status={status}
                isMobile={isMobile}
                hovered={hovered}
                showAccountIdentifier
                subText={<ActivityStatus user={user} activities={activities} />}
            />
        </Clickable>
    );
}, { noop: true });
