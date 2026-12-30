
import { AppData } from "@/data/apps";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Check, ExternalLink, Sparkles } from "lucide-react";

interface AppCardProps {
  app: AppData;
  index: number;
}

const AppCard = ({ app, index }: AppCardProps) => {
  return (
    <Card
      className="bg-lucid-gray/20 border-lucid-gray/30 overflow-hidden animate-fade-in opacity-0 flex flex-col"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start gap-4">
          <img
            src={app.logo}
            alt={`${app.name} logo`}
            width={56}
            height={56}
            className="w-14 h-14 rounded-xl flex-shrink-0"
          />
          <div className="text-left min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="text-xl font-bold">{app.name}</h3>
              {app.status && (
                <span className="text-xs font-medium text-white bg-primary/20 border border-primary/40 rounded-full px-2.5 py-0.5">
                  {app.status}
                </span>
              )}
            </div>
            <p className="text-muted-foreground text-sm mt-1">{app.tagline}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-2 flex-1 text-left">
        <p className="text-sm text-gray-300 mb-4">{app.description}</p>
        <div className="flex gap-2 items-start rounded-lg bg-primary/10 border border-primary/30 p-3 mb-4">
          <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
          <p className="text-sm">
            <span className="font-semibold text-white">AI built in: </span>
            {app.ai}
          </p>
        </div>
        <ul className="space-y-2">
          {app.features.map((feature) => (
            <li key={feature} className="flex gap-2 items-start">
              <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="justify-end pt-2">
        <Button asChild className="bg-primary border-none hover:bg-primary/90">
          <a href={app.websiteUrl} target="_blank" rel="noopener">
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            {app.ctaLabel}
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AppCard;
