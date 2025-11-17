import { QRGenerator } from "@/components/QRGenerator";

const Index = () => {
  return (
    <div className="min-h-screen gradient-subtle flex flex-col">
      <div className="flex-1">
        <QRGenerator />
      </div>
      <footer className="py-8 text-center">
        <p className="text-sm text-muted-foreground font-light">
          made by{" "}
          <a 
            href="https://www.madeshthevar.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-foreground transition-smooth"
          >
            half orange 🍊
          </a>
        </p>
      </footer>
    </div>
  );
};

export default Index;
