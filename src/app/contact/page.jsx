"use client";

import { useRef, useState } from "react";
import { SocialIcon } from "react-social-icons";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { personalInfo } from "@/lib/data";

export default function ContactPage() {
  const formRef = useRef(null);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;
    setIsSending(true);

    try {
      const formData = new FormData(formRef.current);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("from_name"),
          email: formData.get("from_email"),
          message: formData.get("message"),
          website: formData.get("website"),
        }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        throw new Error(result.message || "Please email me directly instead.");
      }

      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      setMessage("");
      formRef.current?.reset();
    } catch (error) {
      toast({
        title: "Failed to send",
        description: error instanceof Error ? error.message : "Try emailing me directly instead.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="portfolio-shell py-10 sm:py-16 min-h-[70vh]">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] md:gap-16">
        {/* Header */}
        <div
          className="min-w-0"
        >
          <h1 className="display-title">
            Get in touch.
          </h1>
          <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
            If you have a project in mind, or just want to say hello, send me a message.
          </p>
          <a href={`mailto:${personalInfo.email}`} className="text-action mt-3 break-all">{personalInfo.email}</a>
        </div>

        {/* Contact form */}
        <div
        >
          <div className="border-t border-border pt-5">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" aria-busy={isSending}>
              <div hidden aria-hidden="true">
                <label htmlFor="website">Leave this field blank</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="from_name" className="text-sm font-medium text-foreground">
                    Name
                  </Label>
                  <Input
                    id="from_name"
                    name="from_name"
                    type="text"
                    placeholder="Your name"
                    maxLength={120}
                    autoComplete="name"
                    disabled={isSending}
                    required
                    className="min-h-11 text-base sm:text-sm bg-background border-input focus:border-primary focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="from_email" className="text-sm font-medium text-foreground">
                    Email
                  </Label>
                  <Input
                    id="from_email"
                    name="from_email"
                    type="email"
                    placeholder="you@example.com"
                    maxLength={254}
                    autoComplete="email"
                    disabled={isSending}
                    required
                    className="min-h-11 text-base sm:text-sm bg-background border-input focus:border-primary focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or idea..."
                  maxLength={4000}
                  disabled={isSending}
                  required
                  className="min-h-[140px] text-base sm:text-sm bg-background border-input focus:border-primary focus:ring-primary/20 resize-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                disabled={isSending}
                className="w-full sm:w-auto min-h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-colors disabled:opacity-50"
              >
                {isSending ? (
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send Message
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </span>
                )}
              </Button>
            </form>
          </div>
        </div>

        {/* Alternative contact */}
        <div
          className="text-left md:col-start-2"
        >
          <p className="text-sm text-muted-foreground mb-3">
            Or find me on
          </p>
          <div className="flex items-center gap-2">
            {personalInfo.socials.map((social) => (
              <SocialIcon
                key={social.label}
                url={social.url}
                aria-label={social.label}
                target="_blank"
                style={{ height: 44, width: 44 }}
                bgColor="transparent"
                fgColor="currentColor"
                className="text-muted-foreground hover:text-primary transition-colors"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
