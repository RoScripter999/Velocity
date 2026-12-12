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

import type { FluxStore } from "@velocity-types";
import { findByCodeLazy, findStoreLazy } from "@webpack";

export const enum CosmeticType {
    AvatarDecoration = 0,
    ProfileEffect = 1,
    Nameplate = 2,
    ProfileFrame = 3,
}

interface ShopItem {
    type: CosmeticType;
    skuId: string;
    asset?: string;
    label?: string;
    palette?: string;
}

interface ShopProduct {
    name: string;
    items: ShopItem[];
}

const ShopStore = findStoreLazy("CollectiblesCategoryStore") as FluxStore & {
    getProduct(skuId: string): ShopProduct | undefined;
};

const fetchProduct = findByCodeLazy('"COLLECTIBLES_PRODUCT_FETCH_SUCCESS"', "include_bundles") as (skuId: string) => Promise<void>;
const pendingProducts = new Map<string, Promise<ShopProduct | undefined>>();

export async function getShopProduct(skuId: string) {
    const product = ShopStore.getProduct(skuId);
    if (product) {
        return product;
    }

    let pending = pendingProducts.get(skuId);
    if (!pending) {
        pending = fetchProduct(skuId)
            .then(() => ShopStore.getProduct(skuId))
            .finally(() => pendingProducts.delete(skuId));
        pendingProducts.set(skuId, pending);
    }
    return pending;
}
