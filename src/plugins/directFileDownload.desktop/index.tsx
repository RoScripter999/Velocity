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

import { Devs } from "@utils/constants";
import definePlugin, { type PluginNative } from "@utils/types";
import type { MouseEvent } from "react";

const Native = VelocityNative.pluginHelpers.DirectFileDownload as PluginNative<typeof import("./native")>;

function saveAttachment(downloadURL: string) {
    Native.saveAttachment(downloadURL).catch(() => VelocityNative.native.openExternal(downloadURL));
}

export default definePlugin({
    name: "DirectFileDownload",
    description: "Directly download files from Discord instead of opening them in the browser",
    authors: [Devs.RoScripter999],

    patches: [
        {
            find: "#{intl::DOWNLOAD}),focusProps:",
            replacement: {
                match: /\i\.\i\.getDefaultLinkInterceptor\((\i)\)/,
                replace: "event=>$self.handleDownload(event,$1)"
            }
        },
        {
            find: '"plaintext-preview-overflow-menu"',
            replacement: {
                match: /(id:"download",.{0,150}?action:\(\)=>{)(?:\i\.isPlatformEmbedded\?\i\(\):)?\i\.current\?\.click\(\)(?=,\i\(\)})/,
                replace: "$1$self.saveAttachment(arguments[0].url)"
            }
        }
    ],

    saveAttachment,

    handleDownload(event: MouseEvent, downloadURL: string) {
        if (event.defaultPrevented) {
            return;
        }

        event.preventDefault();
        saveAttachment(downloadURL);
    }
});
