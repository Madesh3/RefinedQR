import { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Download, Upload } from "lucide-react";
import { toast } from "sonner";
const COLOR_PALETTES = [{
  name: "Charcoal",
  dark: "#2D2A26",
  light: "#F5F3F0"
}, {
  name: "Noir",
  dark: "#1A1A1A",
  light: "#FFFFFF"
}, {
  name: "Sage",
  dark: "#4A5D4E",
  light: "#F8F9F7"
}, {
  name: "Navy",
  dark: "#1E2A3A",
  light: "#F0F2F5"
}, {
  name: "Mocha",
  dark: "#3E2B28",
  light: "#F7F5F3"
}, {
  name: "Slate",
  dark: "#3A4149",
  light: "#F4F5F6"
}];
export const QRGenerator = () => {
  const [url, setUrl] = useState("https://example.com");
  const [darkColor, setDarkColor] = useState("#2D2A26");
  const [lightColor, setLightColor] = useState("#F5F3F0");
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    generateQRCode();
  }, [url, darkColor, lightColor, logoImage]);
  const generateQRCode = async () => {
    if (!url.trim()) return;
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;
      await QRCode.toCanvas(canvas, url, {
        width: 400,
        margin: 2,
        color: {
          dark: darkColor,
          light: lightColor
        },
        errorCorrectionLevel: "H"
      });
      if (logoImage) {
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const img = new Image();
        img.onload = () => {
          const logoSize = canvas.width * 0.2;
          const x = (canvas.width - logoSize) / 2;
          const y = (canvas.height - logoSize) / 2;
          ctx.fillStyle = lightColor;
          ctx.fillRect(x - 8, y - 8, logoSize + 16, logoSize + 16);
          ctx.drawImage(img, x, y, logoSize, logoSize);
          setQrDataUrl(canvas.toDataURL("image/png"));
        };
        img.src = logoImage;
      } else {
        setQrDataUrl(canvas.toDataURL("image/png"));
      }
    } catch (error) {
      toast.error("Failed to generate QR code");
    }
  };
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = event => {
      setLogoImage(event.target?.result as string);
      toast.success("Logo added");
    };
    reader.readAsDataURL(file);
  };
  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = "refined-qr.png";
    link.href = qrDataUrl;
    link.click();
    toast.success("QR code downloaded");
  };
  return <div className="w-full max-w-6xl mx-auto px-6 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-5xl md:text-6xl font-serif mb-4 tracking-tight">Refined QR</h1>
        <p className="text-lg text-muted-foreground font-light max-w-xl mx-auto">
          Create QR codes with understated elegance
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Preview */}
        <div className="flex flex-col items-center justify-center">
          <Card className="p-8 shadow-large border-0 bg-card">
            <canvas ref={canvasRef} className="hidden" />
            {qrDataUrl && <img src={qrDataUrl} alt="Generated QR Code" className="w-full max-w-sm mx-auto transition-elegant" />}
          </Card>
          <Button onClick={handleDownload} className="mt-8 px-8 py-6 text-base transition-smooth hover:shadow-medium" disabled={!qrDataUrl}>
            <Download className="mr-2 h-5 w-5" />
            Download QR Code
          </Button>
        </div>

        {/* Controls */}
        <div className="space-y-8">
          {/* URL Input */}
          <div className="space-y-3">
            <Label htmlFor="url" className="text-base font-medium">
              URL or Text
            </Label>
            <Input id="url" type="text" value={url} onChange={e => setUrl(e.target.value)} placeholder="Enter your URL or text" className="h-12 text-base shadow-soft transition-smooth focus:shadow-medium" />
          </div>

          {/* Color Palettes */}
          <div className="space-y-4">
            <Label className="text-base font-medium">Color Palette</Label>
            <div className="grid grid-cols-3 gap-3">
              {COLOR_PALETTES.map(palette => <button key={palette.name} onClick={() => {
              setDarkColor(palette.dark);
              setLightColor(palette.light);
            }} className="group relative h-16 rounded-lg overflow-hidden shadow-soft hover:shadow-medium transition-smooth">
                  <div className="absolute inset-0 flex">
                    <div className="w-1/2" style={{
                  backgroundColor: palette.dark
                }} />
                    <div className="w-1/2" style={{
                  backgroundColor: palette.light
                }} />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-smooth">
                    <span className="text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-smooth">
                      {palette.name}
                    </span>
                  </div>
                </button>)}
            </div>
          </div>

          {/* Custom Colors */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label htmlFor="dark-color" className="text-base font-medium">
                Dark Color
              </Label>
              <div className="flex gap-2">
                <Input id="dark-color" type="color" value={darkColor} onChange={e => setDarkColor(e.target.value)} className="h-12 w-16 p-1 cursor-pointer" />
                <Input type="text" value={darkColor} onChange={e => setDarkColor(e.target.value)} className="h-12 flex-1 shadow-soft" />
              </div>
            </div>
            <div className="space-y-3">
              <Label htmlFor="light-color" className="text-base font-medium">
                Light Color
              </Label>
              <div className="flex gap-2">
                <Input id="light-color" type="color" value={lightColor} onChange={e => setLightColor(e.target.value)} className="h-12 w-16 p-1 cursor-pointer" />
                <Input type="text" value={lightColor} onChange={e => setLightColor(e.target.value)} className="h-12 flex-1 shadow-soft" />
              </div>
            </div>
          </div>

          {/* Logo Upload */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Center Logo</Label>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
            <Button onClick={() => fileInputRef.current?.click()} variant="outline" className="w-full h-12 shadow-soft hover:shadow-medium transition-smooth">
              <Upload className="mr-2 h-5 w-5" />
              {logoImage ? "Change Logo" : "Upload Logo"}
            </Button>
            {logoImage && <Button onClick={() => setLogoImage(null)} variant="ghost" className="w-full text-muted-foreground">
                Remove Logo
              </Button>}
          </div>
        </div>
      </div>
    </div>;
};