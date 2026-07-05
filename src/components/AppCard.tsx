
import { AppData } from "@/data/apps";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Check, ExternalLink } from "lucide-react";
import { logoMap } from "@/components/AppLogos";

interface AppCardProps {
  app: AppData;
  index: number;
}

const AppCard = ({ app, index }: AppCardProps) => {
  const isFeatured = ["BuildTrace", "Agent Skill Packs", "The OpenClaw Masterclass", "Agent Persona Pack", "Claude Code Prompt Library", "ChatGPT Workflow Packs", "Agent Studio"].includes(app.name);
  const LogoComponent = logoMap[app.name];
  const ctaUrl = app.paymentUrl || app.websiteUrl;

  return (
    <Card className={`bg-lucid-gray/20 border-lucid-gray/30 overflow-hidden animate-fade-in opacity-0`} 
          style={{ animationDelay: `${index * 100}ms` }}>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-4">
          {isFeatured ? (
            <>
              <div className="flex-shrink-0">
                {LogoComponent ? <LogoComponent /> : null}
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold">{app.name}</h3>
                <p className="text-muted-foreground text-sm">{app.description}</p>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-4">
              {LogoComponent ? <LogoComponent /> : null}
            </div>
          )}
        </div>
      </CardHeader>
      {isFeatured ? (
        <CardContent className="pt-0">
          <div className="space-y-2 mt-2">
            {app.features.map((feature, i) => (
              <div key={i} className="flex gap-2 items-start">
                <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm text-left">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      ) : null}
      <CardFooter className="flex flex-col gap-4 pt-2">
        {!isFeatured && (
          <div className="animate-pulse w-full text-center bg-primary/20 py-2 rounded-md border border-primary/40">
            <span className="font-bold text-primary">Coming Soon</span>
          </div>
        )}
        <div className="flex gap-2 justify-end w-full">
          {isFeatured && ctaUrl ? (
            <>
              {app.paymentUrl && app.websiteUrl && (
                <Button
                  variant="outline"
                  className="h-8 text-xs border-lucid-gray/50 bg-transparent hover:bg-lucid-gray/20 flex items-center gap-1"
                  onClick={() => window.open(app.websiteUrl, '_blank')}
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Store
                </Button>
              )}
              <Button
                className="h-8 text-xs bg-primary border-none hover:bg-primary/90 flex items-center gap-1"
                onClick={() => window.open(ctaUrl, '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
                {app.ctaLabel || 'Visit Site'}
              </Button>
            </>
          ) : !isFeatured ? (
            <>
              <Button 
                className="h-8 text-xs bg-[#0A84FF] border-none hover:bg-[#0A84FF]/90 flex items-center gap-1"
                onClick={() => window.open(app.appStoreUrl, '_blank')}
              >
                App Store
              </Button>
              <Button
                className="h-8 text-xs bg-[#00C853] border-none hover:bg-[#00C853]/90 flex items-center gap-1"
                onClick={() => window.open(app.googlePlayUrl, '_blank')}
              >
                Google Play
              </Button>
            </>
          ) : null}
        </div>
      </CardFooter>
    </Card>
  );
};

export default AppCard;
