import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { vProviderMetadata, vUsage } from "@convex-dev/agent";

export default defineSchema({
    todos: defineTable({
        text: v.string(),
        completed: v.boolean(),
    }),
    rawUsage: defineTable({
        userId: v.string(),
        agentName: v.optional(v.string()),
        model: v.string(),
        provider: v.string(),

        // stats
        usage: vUsage,
        providerMetadata: v.optional(vProviderMetadata),

        // In this case, we're setting it to the first day of the current month,
        // using UTC time for the month boundaries.
        // You could alternatively store it as a timestamp number.
        // You can then fetch all the usage at the end of the billing period
        // and calculate the total cost.
        billingPeriod: v.string(), // When the usage period ended
    }).index("billingPeriod_userId", ["billingPeriod", "userId"]),

    invoices: defineTable({
        userId: v.string(),
        billingPeriod: v.string(),
        amount: v.number(),
        status: v.union(
            v.literal("pending"),
            v.literal("paid"),
            v.literal("failed")
        ),
    }).index("billingPeriod_userId", ["billingPeriod", "userId"]),
});
