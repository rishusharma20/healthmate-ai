export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30 backdrop-blur">
      <div className="container px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="text-destructive">⚠️</span>
            <p className="text-center md:text-left">
              <strong>Disclaimer:</strong> Not a medical diagnosis. For emergencies, call your doctor or 911.
            </p>
          </div>

          <div className="flex gap-4 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
