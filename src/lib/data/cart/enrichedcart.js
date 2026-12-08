
import prisma from "@/lib/prisma";

export async function enrichCart(cart) {
    if (!cart.length) return [];

    const menuIds = [...new Set(cart.map(item => item.menuId))];

    const menus = await prisma.menu.findMany({
        where: {
            id: {
                in: menuIds
            }
        },
        include: {
            addOns: true,
            restaurant: {
                select: {
                    id: true,
                    qrCodeUrl: true,
                    kpayPhones: true,
                },
            },
        },
    });

    const menuMap = new Map(
        menus.map(menu => [menu.id, menu])
    );

    return cart
        .map(item => {
            const menu = menuMap.get(item.menuId);

            if (!menu) return null;

            const selectedAddOns = menu.addOns.filter(addon =>
                item.addOns.includes(addon.id)
            );

            return {
                menuId: item.menuId,
                name: menu.name,
                price: menu.price,
                imageUrl: menu.imageUrl,
                quantity: item.quantity,
                addOns: selectedAddOns,
                restaurant: menu.restaurant,
            };
        })
        .filter(Boolean);
}

export function calculateTotal(enrichedCart) {
    return enrichedCart.reduce((total, item) => {
        const addonTotal = item.addOns.reduce(
            (sum, addon) => sum + addon.price,
            0
        );

        return total + (item.price + addonTotal) * item.quantity;
    }, 0);
}
