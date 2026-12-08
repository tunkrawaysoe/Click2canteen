
import { Suspense } from "react";

import { getMenuWithAddons } from "@/lib/data/menu/menu";
import MenuDetailClient from "@/components/menu/MenuDetailClient";
import { getCartAction } from "@/actions/cart";
import { enrichCart } from "@/lib/data/cart/cart";
import { getUserProfile } from "@/lib/data/user/user";

export default async function MenuDetailPage({ params }) {
    const { menuId } = await params;

    const user = await getUserProfile();
    const userId = user?.id;

    const cart = await getCartAction(userId);

    const [menu, cartDetails] = await Promise.all([
        getMenuWithAddons(menuId),
        enrichCart(cart)
    ]);

    return (
        <Suspense fallback={<MenuDetailFallback />}>
            <MenuDetailClient
                menu={menu}
                cart={cartDetails}
                userId={userId}
            />
        </Suspense>
    );
}

function MenuDetailFallback() {
    return (
        <div className="max-w-xl mx-auto p-4 mt-8 border rounded-md shadow-md animate-pulse">
            <div className="w-full h-72 rounded-lg bg-gray-300 mb-6"></div>

            <div className="h-6 bg-gray-300 rounded w-3/4 mb-4"></div>

            <div className="space-y-2 mb-4">
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6"></div>
            </div>

            <div className="h-5 bg-gray-300 rounded w-1/3 mb-6"></div>

            <div className="mb-6">
                <div className="h-5 bg-gray-300 rounded w-1/4 mb-2"></div>
                <div className="h-8 w-20 bg-gray-300 rounded"></div>
            </div>

            <div className="mb-6">
                <div className="h-5 bg-gray-300 rounded w-1/4 mb-4"></div>
                <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-5 bg-gray-300 rounded w-3/4"></div>
                    ))}
                </div>
            </div>

            <div className="h-10 bg-gray-400 rounded cursor-wait"></div>
        </div>
    );
}
