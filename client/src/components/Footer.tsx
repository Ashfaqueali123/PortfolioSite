import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="border-t mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mb-3">
              Portfolio
            </h3>
            <p className="text-sm text-muted-foreground">
              Creating beautiful digital experiences with passion and precision.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" data-testid="link-footer-home">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Home
                </span>
              </Link>
              <Link href="/portfolio" data-testid="link-footer-portfolio">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Portfolio
                </span>
              </Link>
              <Link href="/blog" data-testid="link-footer-blog">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Blog
                </span>
              </Link>
              <Link href="/contact" data-testid="link-footer-contact">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Contact
                </span>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log("GitHub clicked")}
                data-testid="button-footer-github"
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log("LinkedIn clicked")}
                data-testid="button-footer-linkedin"
              >
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => console.log("Email clicked")}
                data-testid="button-footer-email"
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
