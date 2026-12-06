import { z } from "zod";

const participantSchema = z.object({
  name: z.string().nonempty("participant name is required"),
  victim: z.boolean().optional(),
});

const lineSchema = z.discriminatedUnion("lineType", [
  z.object({
    lineType: z.literal("CONTEXT"),
    text: z.string().nonempty("line text is required"),
    punchLine: z.boolean().optional(),
    participants: z.array(participantSchema).max(0, "context lines cannot have participants")
  }),
  
  z.object({
    lineType: z.literal("SPEECH"),
    text: z.string().nonempty("line text is required"),
    punchLine: z.boolean().optional(),
    participants: z.array(participantSchema)
      .min(1, "line must have at least one participant")
      .superRefine((participants, ctx) => {
        const seen = new Map<string, string>();
        participants.forEach((participant, index) => {
          const normalized = participant.name.trim().toLowerCase();
          if (!normalized) return;
          const existing = seen.get(normalized);
          if (existing !== undefined) {
            ctx.addIssue({
              code: "custom",
              path: [index, "name"],
              message: `Duplicate participant: ${existing}`,
            });
          } else {
            seen.set(normalized, participant.name.trim());
          }
        });
      })
  })
]);

const conversationSchema = z.object({
  id: z.uuid(),
  lines: z.array(lineSchema),
  createdOn: z.string(),
  conversationDate: z.string().nonempty("conversation date is required"),
  isNsfw: z.boolean().optional().default(false)
});

export default conversationSchema;