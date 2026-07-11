export const Roles = {
    ADMIN: "admin",
    CUSTOMER: "customer",
    SELLER: "seller",
} as const;

export type Role = (typeof Roles)[keyof typeof Roles];