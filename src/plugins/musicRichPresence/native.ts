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

import type { IpcMainInvokeEvent } from "electron";

const UserNameRegex = /^[\w-]{2,15}$/;

export async function fetchLastFmProfileHtml(_event: IpcMainInvokeEvent, username: string) {
    if (!UserNameRegex.test(username)) {
        throw new Error("Invalid Last.FM username");
    }

    const url = `https://www.last.fm/user/${encodeURIComponent(username)}`;
    const res = await fetch(url, {
        headers: {
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"
        }
    });

    if (!res.ok)
        throw new Error(`Failed to fetch Last.FM profile: ${res.status} ${res.statusText}`);

    return await res.text();
}
