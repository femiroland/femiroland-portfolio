"use client";

import React from "react";
import { ChevronRight, Loader2 } from "lucide-react";
import { z } from "zod";

import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { cn } from "@/lib/utils";
import { useToast } from "./ui/use-toast";
import { Button } from "./ui/button";

const formSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

type FieldErrors = Partial<
  Record<keyof z.infer<typeof formSchema>, string>
>;

const ContactForm = () => {
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [errors, setErrors] = React.useState<FieldErrors>({});

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});

    const result = formSchema.safeParse({
      fullName,
      email,
      message,
    });

    if (!result.success) {
      const fieldErrors: FieldErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FieldErrors;

        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(result.data),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }

      toast({
        title: "Message sent",
        description: "Thanks for reaching out. I'll get back to you soon.",
        variant: "default",
        className: "top-0 mx-auto fixed md:top-4 md:right-4",
      });

      setFullName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      toast({
        title: "Message not sent",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        variant: "destructive",
        className: "top-0 fixed md:top-4 md:right-4",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="mx-auto w-full sm:mt-4"
      onSubmit={handleSubmit}
      aria-busy={loading}
      noValidate
    >
      <div className="mb-4 flex flex-col gap-4 md:flex-row">
        <LabelInputContainer>
          <Label htmlFor="fullname">Full name</Label>
          <Input
            id="fullname"
            name="fullName"
            placeholder="Your name"
            type="text"
            autoComplete="name"
            value={fullName}
            disabled={loading}
            onChange={(e) => {
              setFullName(e.target.value);
              setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            aria-invalid={!!errors.fullName}
          />
          {errors.fullName && (
            <p className="text-sm text-red-500" role="alert">
              {errors.fullName}
            </p>
          )}
        </LabelInputContainer>

        <LabelInputContainer>
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            name="email"
            placeholder="you@example.com"
            type="email"
            autoComplete="email"
            value={email}
            disabled={loading}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-sm text-red-500" role="alert">
              {errors.email}
            </p>
          )}
        </LabelInputContainer>
      </div>

      <div className="mb-4 grid w-full gap-2">
        <Label htmlFor="content">Your message</Label>
        <Textarea
          id="content"
          name="message"
          placeholder="Tell me about your project or opportunity..."
          value={message}
          disabled={loading}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={!!errors.message}
        />

        {errors.message && (
          <p className="text-sm text-red-500" role="alert">
            {errors.message}
          </p>
        )}

        <p className="text-sm text-muted-foreground">
          Your information will only be used to respond to your message.
        </p>
      </div>

      <Button
        disabled={loading}
        className="group/btn relative block h-11 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:from-zinc-900 dark:to-zinc-900"
        type="submit"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending message...
          </span>
        ) : (
          <span className="flex items-center justify-center">
            Send message
            <ChevronRight className="ml-3 h-4 w-4" />
          </span>
        )}

        <BottomGradient />
      </Button>
    </form>
  );
};

export default ContactForm;

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />

      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-orange-400 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};
