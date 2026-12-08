
import { Suspense } from "react";
import Link from "next/link";

import { getCartAction } from "@/actions/cart";
import { getUserProfile } from "@/lib/data/user/user";
import { enrichCart } from "@/lib/data/cart/cart";

import CartListClient from "@/components/CartListClient";
import CartListSkeleton from "@/components/CartListSkeleton";
import BackButton from "@/components/buttons/BackButton";

export default async function CartPage() {
    const user = await getUserProfile();
    const userId = user?.id || "guest";

    const cart = await getCartAction(userId);
    const cartDetails = await enrichCart(cart);

    return (
        <div className="max-w-4xl mx-auto p-6">
            <Suspense fallback={<CartListSkeleton count={2} />}>
                {cartDetails.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center text-gray-700 py-50 gap-3">
                        <div className="text-6xl">🛒</div>

                        <h2 className="text-lg font-semibold">
                            Your cart is empty
                        </h2>

                        <p className="text-sm">
                            Looks like you haven’t added anything yet.
                        </p>

                        <Link
                            href="/canteens"
                            className="mt-4 inline-block px-5 py-2.5 bg-blue-900 text-white rounded-md hover:bg-blue-900 transition"
                        >
                            Browse Restaurants
                        </Link>
                    </div>
                ) : (
                    <CartListClient
                        cartItems={cartDetails}
                        userId={userId}
                    />
                )}
            </Suspense>

            <BackButton />
        </div>
    );
}
