import prisma from "@/lib/prisma";

export async function enrichCart(cart) {
    const menuIds = cart.map(item => item.menuId);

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

            return {
                ...item,
                menu,
            };
        })
        .filter(Boolean);
}

export function calculateTotal(enrichedCart) {
  let total = 0;
  for (const item of enrichedCart) {
    const selectedAddOns = item.addOns.map((id) =>
      item.menu.addOns.find((a) => a.id === id)
    );
    const addonTotal = selectedAddOns.reduce(
      (sum, addon) => sum + (addon?.price || 0),
      0
    );
    total += (item.menu.price + addonTotal) * item.quantity;
  }
  return total;
}
