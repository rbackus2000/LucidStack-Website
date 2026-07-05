
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Download as DownloadIcon, Loader2 } from "lucide-react";

const DOWNLOAD_ENDPOINT =
  "https://cgzsbbfwzemvfriqemqt.supabase.co/functions/v1/lucidstack-download";

interface Product {
  name: string;
  url: string;
}

const Download = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    sessionId ? "loading" : "error"
  );

  useEffect(() => {
    if (!sessionId) return;
    fetch(`${DOWNLOAD_ENDPOINT}?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        setProducts(data.products);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [sessionId]);

  return (
    <div className="bg-lucid-dark min-h-screen">
      <div className="container-custom px-4 md:px-8 py-16">
        <div className="max-w-2xl mx-auto text-center">
          {status === "loading" && (
            <div className="flex flex-col items-center gap-4 py-16">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
              <p className="text-muted-foreground">Verifying your purchase…</p>
            </div>
          )}

          {status === "ready" && (
            <>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/20 border border-primary/40 mb-6">
                <Check className="w-7 h-7 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Thanks for your purchase!
              </h1>
              <p className="text-muted-foreground mb-8">
                Your downloads are ready. Links are valid for 24 hours — save the
                files somewhere safe.
              </p>
              <div className="space-y-4 text-left">
                {products.map((product) => (
                  <Card
                    key={product.name}
                    className="bg-lucid-gray/20 border-lucid-gray/30"
                  >
                    <CardContent className="flex items-center justify-between gap-4 py-4">
                      <span className="font-medium text-white">{product.name}</span>
                      <Button
                        className="h-8 text-xs bg-primary border-none hover:bg-primary/90 flex items-center gap-1"
                        onClick={() => window.open(product.url, "_blank")}
                      >
                        <DownloadIcon className="w-4 h-4" />
                        Download
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <p className="text-muted-foreground text-sm mt-8">
                Link expired or trouble downloading? Contact{" "}
                <a href="mailto:support@lucidstack.ai" className="text-primary">
                  support@lucidstack.ai
                </a>{" "}
                with your Stripe receipt.
              </p>
            </>
          )}

          {status === "error" && (
            <div className="py-16">
              <h1 className="text-3xl font-bold text-white mb-4">
                We couldn't verify that purchase
              </h1>
              <p className="text-muted-foreground mb-8">
                This download page only works right after checkout. If you already
                paid, contact{" "}
                <a href="mailto:support@lucidstack.ai" className="text-primary">
                  support@lucidstack.ai
                </a>{" "}
                with your receipt and we'll send your files.
              </p>
              <Link to="/">
                <Button className="bg-primary border-none hover:bg-primary/90">
                  Back to Home
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Download;
