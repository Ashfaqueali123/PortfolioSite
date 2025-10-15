import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Mail, Send, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div>
        <h3 className="text-2xl font-semibold mb-4">Send Me a Message</h3>
        <p className="text-muted-foreground mb-6">
          Have a project in mind? I'd love to hear about it. Fill out the form
          and I'll get back to you as soon as possible.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Your name"
              required
              data-testid="input-name"
            />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="your@email.com"
              required
              data-testid="input-email"
            />
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Tell me about your project..."
              rows={5}
              required
              data-testid="input-message"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isSubmitted}
            data-testid="button-submit"
          >
            {isSubmitted ? (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Message Sent!
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </div>

      <Card className="p-8 h-fit">
        <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-md">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Email</p>
              <p className="text-muted-foreground" data-testid="text-email">
                hello@example.com
              </p>
            </div>
          </div>

          <div>
            <p className="font-medium mb-2">Availability</p>
            <p className="text-muted-foreground">
              Currently available for freelance projects
            </p>
          </div>

          <div>
            <p className="font-medium mb-3">Follow Me</p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => console.log("Social clicked")}
                data-testid="button-social-github"
              >
                GitHub
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => console.log("Social clicked")}
                data-testid="button-social-linkedin"
              >
                LinkedIn
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => console.log("Social clicked")}
                data-testid="button-social-twitter"
              >
                Twitter
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
