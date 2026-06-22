import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createContactSubmission } from "./db";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(z.object({
        visitorName: z.string().min(1, "Name is required"),
        phoneNumber: z.string().min(1, "Phone number is required"),
        subject: z.string().min(1, "Subject is required"),
        comments: z.string().min(1, "Comments are required"),
      }))
      .mutation(async ({ input }) => {
        try {
          await createContactSubmission({
            visitorName: input.visitorName,
            phoneNumber: input.phoneNumber,
            subject: input.subject,
            comments: input.comments,
          });

          // Notify owner of new contact submission
          await notifyOwner({
            title: "New Contact Form Submission",
            content: `New message from ${input.visitorName} (${input.phoneNumber})\n\nSubject: ${input.subject}\n\nMessage: ${input.comments}`,
          });

          return { success: true };
        } catch (error) {
          console.error("Failed to submit contact form:", error);
          throw new Error("Failed to submit contact form");
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
