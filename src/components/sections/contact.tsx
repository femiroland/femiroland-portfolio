"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  const email = config.email.replace(/^mailto:/, "");

  return (
    <SectionWrapper
      id="contact"
      className="min-h-screen max-w-7xl mx-auto"
    >
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        }
      />

      <div className="relative z-10 mx-4 grid grid-cols-1 md:grid-cols-2">
        <Card className="mt-10 w-full rounded-xl border-white/10 bg-white/70 backdrop-blur-sm dark:bg-black/70 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">
              Contact Form
            </CardTitle>

            <CardDescription>
              Have a project in mind or want to work together? Reach me at{" "}
              <a
                href={`mailto:${email}`}
                className="text-foreground underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                {email}
              </a>{" "}
              or leave a message below.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
