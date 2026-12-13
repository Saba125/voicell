
export const queryKeys = {
  products: {
    all: ["products"] as const,
    details: (uid: number | string) => ["products", uid] as const,
  },
};
