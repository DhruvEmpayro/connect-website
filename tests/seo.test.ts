import { buildMetadata } from "@/lib/seo";

describe("buildMetadata", () => {
  it("creates unique titles and canonical paths", () => {
    const metadata = buildMetadata({
      title: "Pricing",
      description: "Plan packaging for EMPAYRO Connect",
      path: "/pricing",
    });

    expect(metadata.title).toBe("Pricing | EMPAYRO Connect");
    expect(metadata.alternates?.canonical).toContain("/pricing");
    expect(metadata.openGraph?.title).toBe("Pricing | EMPAYRO Connect");
  });
});
